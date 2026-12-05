import { MinecraftNameForm } from "@/components/form/minecraft-name";
import { useState, useMemo, useCallback } from "react";
import { DataTable } from "@/components/custom/data-table";
import type { DataTableProps } from "@gorth-com/primitive/utils/interface";
import { NavIdentity } from "@/components/dashboard/nav-user";
import { Button } from "@gorth-com/primitive/custom/button";
import { Spinner } from "@gorth-com/primitive/pattern/spinner";
import { toast } from "@gorth-com/primitive/custom/toast";
import { useFriends, useFriendMutation } from "@/queries/profile";
import { normalizeFetcherError } from "@/utils/fetcher";
import type { FriendRow } from "@/schemas/profile";

export function FriendTable() {
  const query = useFriends();
  const mutation = useFriendMutation();
  const [pagination, setPagination] = useState({ pageIndex: 0, pageSize: 10 });
  const [search, setSearch] = useState("");
  const { mutateAsync } = mutation;
  const run = useCallback(
    async (input: Parameters<typeof mutateAsync>[0]) => {
      try {
        await mutateAsync(input);
        setPagination((current) => ({ ...current, pageIndex: 0 }));
      } catch (error) {
        toast.add({
          type: "error",
          title: normalizeFetcherError(error).message,
        });
      }
    },
    [mutateAsync],
  );
  const filtered = (query.data?.items ?? []).filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase()),
  );
  const columns = useMemo<DataTableProps<FriendRow>["columns"]>(
    () => [
      {
        id: "name",
        accessorKey: "name",
        header: "Player",
        cell: ({ row }) => (
          <NavIdentity
            user={{ name: row.original.name, avatar: row.original.avatar }}
            description={
              row.original.status === "accepted"
                ? "Friend"
                : row.original.incoming
                  ? "Incoming request"
                  : "Request sent"
            }
          />
        ),
      },
      {
        id: "createdAt",
        accessorKey: "createdAt",
        header: "Created at",
      },
      {
        id: "action",
        header: "Action",
        cell: ({ row }) => (
          <div className="flex gap-2">
            {row.original.status === "requested" && row.original.incoming ? (
              <Button
                variant="outline"
                disabled={mutation.isPending}
                onClick={() =>
                  void run({ id: row.original.id, action: "accept" })
                }
              >
                Accept
              </Button>
            ) : null}
            <Button
              variant="ghost"
              disabled={mutation.isPending}
              onClick={() => {
                if (window.confirm("Remove this friendship or request?"))
                  void run({ id: row.original.id, action: "remove" });
              }}
            >
              Remove
            </Button>
          </div>
        ),
      },
    ],
    [mutation.isPending, run],
  );
  return (
    <DataTable
      columns={columns}
      data={filtered.slice(
        pagination.pageIndex * pagination.pageSize,
        (pagination.pageIndex + 1) * pagination.pageSize,
      )}
      rowCount={filtered.length}
      pagination={pagination}
      onPaginationChange={setPagination}
      nav={{
        name: "Friend",
        description:
          "Send a request using an exact Minecraft name. Only the recipient can accept.",
      }}
      search={{
        value: search,
        placeholder: "Search friends...",
        onValueChange: (value) => {
          setSearch(value);
          setPagination((current) => ({ ...current, pageIndex: 0 }));
        },
      }}
      render={
        <MinecraftNameForm
          pending={mutation.isPending}
          submitLabel="Send request"
          onSubmit={(name) => run({ name })}
        />
      }
      loading={query.isPending}
      loadingMessage={<Spinner variant="infinite" className="mx-auto size-8" />}
      onReload={() => void query.refetch()}
      emptyMessage={
        query.isError
          ? "Unable to load friends. Check the database migration."
          : "No friend requests or friendships yet."
      }
    />
  );
}
