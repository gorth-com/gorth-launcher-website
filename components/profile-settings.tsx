import { Spinner } from "@gorth-com/primitive/pattern/spinner";
import { ProfileSettingsForm } from "@/components/form/profile-settings";
import { useProfile } from "@/queries/profile";

export function ProfileSettings() {
  const query = useProfile();
  return query.isPending ? (
    <Spinner variant="infinite" className="mx-auto size-8" />
  ) : query.data ? (
    <ProfileSettingsForm initial={query.data.preferences} />
  ) : (
    <p role="alert">
      Unable to load preferences. Check your session and dashboard database
      migration.
    </p>
  );
}
