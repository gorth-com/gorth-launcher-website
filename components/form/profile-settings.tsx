import { Link } from "@gorth-com/primitive/cores/tanstack/router";
import {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
} from "@gorth-com/primitive/custom/tabs";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@gorth-com/primitive/default/card";
import { Button } from "@gorth-com/primitive/custom/button";
import {
  Field,
  FieldLabel,
  FieldGroup,
} from "@gorth-com/primitive/default/field";
import { useForm } from "@gorth-com/primitive/cores/tanstack/form";
import { Switch } from "@gorth-com/primitive/default/switch";
import {
  Select,
  SelectTrigger,
  SelectGroup,
  SelectContent,
  SelectItem,
  SelectValue,
} from "@gorth-com/primitive/custom/select";
import { toast } from "@gorth-com/primitive/custom/toast";
import { useProfileMutation } from "@/queries/profile";
import { authUrl } from "@/utils/client-environment";
import { normalizeFetcherError } from "@/utils/fetcher";
import {
  profilePreferencesFormSchema,
  type ProfilePreferences,
} from "@/schemas/profile";
export function ProfileSettingsForm({
  initial,
}: {
  initial: ProfilePreferences;
}) {
  const mutation = useProfileMutation();
  const form = useForm({
    defaultValues: initial,
    validators: { onSubmit: profilePreferencesFormSchema },
    onSubmit: async ({ value: preferences }) => {
      try {
        await mutation.mutateAsync({ action: "preferences", preferences });
        toast.add({ type: "success", title: "Preferences saved" });
      } catch (error) {
        toast.add({
          type: "error",
          title: normalizeFetcherError(error).message,
        });
      }
    },
  });
  return (
    <form
      className="flex flex-col gap-6"
      onSubmit={(event) => {
        event.preventDefault();
        void form.handleSubmit();
      }}
    >
      <FieldGroup>
        <Tabs defaultValue="general">
          <TabsList className="max-w-full justify-start overflow-x-auto">
            {["General", "Account", "Privacy", "Notifications"].map((title) => (
              <TabsTrigger key={title} value={title.toLowerCase()}>
                {title}
              </TabsTrigger>
            ))}
          </TabsList>
          <TabsContent value="general">
            <Card>
              <CardHeader>
                <CardTitle>General</CardTitle>
                <CardDescription>
                  Profile communication language; the current interface is
                  English.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form.Field name="language">
                  {(field) => (
                    <Field>
                      <FieldLabel htmlFor="language">
                        Preferred language
                      </FieldLabel>

                      <Select
                        value={field.state.value}
                        onValueChange={(value) => {
                          if (value === "en" || value === "vi")
                            field.handleChange(value);
                        }}
                      >
                        <SelectTrigger id="language" onBlur={field.handleBlur}>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectGroup>
                            <SelectItem value="en">English</SelectItem>
                            <SelectItem value="vi">Tiếng Việt</SelectItem>
                          </SelectGroup>
                        </SelectContent>
                      </Select>
                    </Field>
                  )}
                </form.Field>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="account">
            <Card>
              <CardHeader>
                <CardTitle>Account</CardTitle>
                <CardDescription>
                  Password, email and security belong to the central SSO
                  account. Change your Minecraft name on Profile.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div>
                  <Button
                    nativeButton={false}
                    variant="outline"
                    render={<Link to={new URL("/settings", authUrl).href} />}
                  >
                    Open SSO settings
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="privacy">
            <Card>
              <CardHeader>
                <CardTitle>Privacy</CardTitle>
                <CardDescription>
                  Your game name is public. Skin textures stay private until you
                  explicitly enable publishing here; cached public copies cannot
                  be recalled.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form.Field name="allowFriendRequests">
                  {(field) => (
                    <Field orientation="horizontal">
                      <FieldLabel htmlFor="allow-friends">
                        Allow friend requests
                      </FieldLabel>
                      <Switch
                        id="allow-friends"
                        name={field.name}
                        checked={field.state.value}
                        onCheckedChange={field.handleChange}
                        onBlur={field.handleBlur}
                      />
                    </Field>
                  )}
                </form.Field>
                <form.Field name="publicSkin">
                  {(field) => (
                    <Field orientation="horizontal">
                      <FieldLabel htmlFor="public-skin">
                        Publish my active skin for Minecraft
                      </FieldLabel>
                      <Switch
                        id="public-skin"
                        name={field.name}
                        checked={field.state.value}
                        onCheckedChange={field.handleChange}
                        onBlur={field.handleBlur}
                      />
                    </Field>
                  )}
                </form.Field>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="notifications">
            <Card>
              <CardHeader>
                <CardTitle>Notifications</CardTitle>
                <CardDescription>
                  Show incoming friend activity on this website. This does not
                  subscribe you to email or push delivery.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form.Field name="friendNotifications">
                  {(field) => (
                    <Field orientation="horizontal">
                      <FieldLabel htmlFor="friend-notifications">
                        Friend activity
                      </FieldLabel>
                      <Switch
                        id="friend-notifications"
                        name={field.name}
                        checked={field.state.value}
                        onCheckedChange={field.handleChange}
                        onBlur={field.handleBlur}
                      />
                    </Field>
                  )}
                </form.Field>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </FieldGroup>
      <Button type="submit" disabled={mutation.isPending}>
        Save settings
      </Button>
    </form>
  );
}
