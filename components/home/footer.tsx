import Link from "next/link";

export function Footer() {
  return (
    <>
      <hr className="mt-10 mb-5 w-full" />
      <footer className="mb-8 flex w-full justify-between text-sm">
        <span>Movies</span>
        <span>
          Data provided by{" "}
          <Link href={"https://www.themoviedb.org"} target="_blank">
            TMDB
          </Link>{" "}
          and{" "}
          <Link href={"https://www.omdbapi.com/"} target="_blank">
            OMDb API
          </Link>
        </span>
      </footer>
    </>
  );
}
