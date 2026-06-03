import { UserName } from "@/components/home/user-name";
import { TypographyH1 } from "@/components/typography/TypographyH1";

export default async function HomePage() {
  return (
    <div className="w-full text-center">
      <TypographyH1>
        Welcome
        <UserName />!
      </TypographyH1>
    </div>
  );
}
