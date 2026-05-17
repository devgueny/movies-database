import { TypographyH1 } from "@/components/typography/TypographyH1";
import { TypographyH4 } from "@/components/typography/TypographyH4";
import Link from "next/link";

export default function CreditsPage() {
  return (
    <div>
      <TypographyH1>Credits</TypographyH1>
      <TypographyH4>TMDB</TypographyH4>
      <p>
        This product uses the TMDB API but is not endorsed or certified by{" "}
        <Link href={"https://www.themoviedb.org"} target="_blank">
          TMDB
        </Link>
        .
      </p>
    </div>
  );
}
