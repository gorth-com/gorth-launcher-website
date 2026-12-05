import { SkinUploadForm } from "@/components/form/skin-upload";
import { useEffect, useState } from "react";
import { SkinViewer } from "@/components/skin-viewer";
import { Palette } from "@gorth-com/primitive/cores/lucide";
import { Spinner } from "@gorth-com/primitive/pattern/spinner";
import {
  Empty,
  EmptyHeader,
  EmptyTitle,
  EmptyDescription,
  EmptyMedia,
} from "@gorth-com/primitive/default/empty";
import { Link } from "@gorth-com/primitive/cores/tanstack/router";
import { normalizeFetcherError } from "@/utils/fetcher";
import { Button } from "@gorth-com/primitive/custom/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@gorth-com/primitive/default/card";
import { useSkins, useSkinMutation } from "@/queries/skin";
export function SkinManager() {
  const query = useSkins();
  const mutation = useSkinMutation();
  const [model, setModel] = useState<"classic" | "slim">("classic");
  const [selectedId, setSelectedId] = useState("");
  const [uploadPreview, setUploadPreview] = useState<string | null>(null);
  const selected =
    query.data?.items.find((item) => item.id === selectedId) ??
    query.data?.items.find((item) => item.isActive) ??
    query.data?.items[0];
  useEffect(
    () => () => {
      if (uploadPreview) URL.revokeObjectURL(uploadPreview);
    },
    [uploadPreview],
  );
  const [message, setMessage] = useState("");
  async function run(input: Parameters<typeof mutation.mutateAsync>[0]) {
    setMessage("");
    try {
      await mutation.mutateAsync(input);
      setMessage("Saved.");
      return true;
    } catch (error) {
      setMessage(normalizeFetcherError(error).message);
      return false;
    }
  }
  return (
    <div className="space-y-6">
      {uploadPreview || selected ? (
        <Card>
          <CardHeader>
            <CardTitle>
              {uploadPreview ? "Upload preview" : selected?.name}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <SkinViewer
              src={
                uploadPreview ?? "/skin/file?id=" + selected!.id + "&preview=1"
              }
              model={uploadPreview ? model : selected!.model}
              name={uploadPreview ? "New skin preview" : selected!.name}
            />
          </CardContent>
        </Card>
      ) : null}
      <Card>
        <CardHeader>
          <CardTitle>Upload a skin</CardTitle>
        </CardHeader>
        <CardContent>
          <SkinUploadForm
            model={model}
            pending={mutation.isPending}
            onModelChange={setModel}
            onFileChange={(file) => setUploadPreview(file ? URL.createObjectURL(file) : null)}
            onSubmit={(data) => run({ action: "upload", data })}
          />
          <p aria-live="polite" className="mt-3 text-sm">
            {message}
          </p>
        </CardContent>
      </Card>
      <p className="text-sm text-muted-foreground">
        Uploads remain private. Choose an active skin, then explicitly enable
        publishing in Settings → Privacy to make it available to Minecraft
        clients. Website SSO alone is not a Minecraft game session.
      </p>
      {query.isPending && (
        <div
          role="status"
          aria-label="Loading skins"
          className="flex justify-center py-8"
        >
          <Spinner variant="infinite" className="size-8" />
        </div>
      )}
      {query.isError && (
        <p role="alert">
          Unable to load skins. Check your session and database configuration.
        </p>
      )}
      {query.data?.items.length === 0 && (
        <Empty className="border">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <Palette />
            </EmptyMedia>
            <EmptyTitle>No skins yet</EmptyTitle>
            <EmptyDescription>
              Upload a PNG skin using the form above to start your collection.
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      )}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {query.data?.items.map((skin) => (
          <Card key={skin.id}>
            <CardHeader>
              <CardTitle className="truncate">{skin.name}</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <img
                src={"/skin/file?id=" + skin.id + "&preview=1"}
                alt={skin.name + " texture"}
                width={128}
                height={128}

                className="mx-auto object-contain [image-rendering:pixelated]"
              />
              <p className="text-sm text-muted-foreground">
                {skin.model} {skin.isActive && "· Active"}
              </p>
              <dl className="flex flex-col gap-2 text-sm">
                <div>
                  <dt>Skin ID</dt>
                  <dd className="break-all">{skin.id}</dd>
                </div>
                <div>
                  <dt>Created at</dt>
                  <dd>{skin.createdAt}</dd>
                </div>
                <div>
                  <dt>Checksum</dt>
                  <dd className="break-all">{skin.checksum}</dd>
                </div>
              </dl>
              <div className="flex flex-wrap gap-2">
                <Button
                  variant="outline"
                  onClick={() => {
                    setUploadPreview(null);
                    setSelectedId(skin.id);
                  }}
                >
                  Preview 3D
                </Button>
                <Button
                  className="h-9"
                  disabled={skin.isActive || mutation.isPending}
                  onClick={() => void run({ action: "activate", id: skin.id })}
                >
                  Use skin
                </Button>
                <Button
                  nativeButton={false}
                  className="h-9"
                  variant="outline"
                  render={<Link to={"/skin/file?id=" + skin.id} />}
                >
                  Download
                </Button>
                <Button
                  className="h-9"
                  variant="outline"
                  disabled={mutation.isPending}
                  onClick={() => {
                    if (window.confirm("Delete this skin?"))
                      void run({ action: "delete", id: skin.id });
                  }}
                >
                  Delete
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
