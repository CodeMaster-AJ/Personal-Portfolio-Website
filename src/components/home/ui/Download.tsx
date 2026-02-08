import Link from "next/link";

const Download = () => {
  return (
    <Link
      className="app__filled_btn min-w-[10rem]"
      href="/Pdfs/CV(Final).pdf"
      target="_blank"
    >
      Download CV
    </Link>
  );
};

export default Download;
