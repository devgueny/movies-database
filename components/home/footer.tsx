import Link from "next/link";

export function Footer() {
  return (
    <>
      <hr className="mt-10 mb-5" />
      <footer className="mb-8 flex justify-between text-sm">
        <span>Movies</span>
        <span>
          Data provided by{" "}
          <Link href={"https://www.themoviedb.org"} target="_blank">
            TMDB
          </Link>
        </span>
      </footer>
    </>
  );
}
