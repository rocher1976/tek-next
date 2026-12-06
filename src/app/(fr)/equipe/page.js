import TeamView from "@/views/TeamView";
import { pageMetadata } from "@/i18n/metadata";
import { team as t, teamMembers, teamPartners } from "@/i18n/pages/fr";

export const metadata = pageMetadata({ key: "team", lang: "fr", ...t.meta });

export default function TeamPage() {
  return (
    <TeamView
      lang="fr"
      t={t}
      members={teamMembers}
      partners={teamPartners}
    />
  );
}
