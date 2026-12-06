import TeamView from "@/views/TeamView";
import { pageMetadata } from "@/i18n/metadata";
import { team as t, teamMembers, teamPartners } from "@/i18n/pages/en";

export const metadata = pageMetadata({ key: "team", lang: "en", ...t.meta });

export default function TeamPage() {
  return (
    <TeamView
      lang="en"
      t={t}
      members={teamMembers}
      partners={teamPartners}
    />
  );
}
