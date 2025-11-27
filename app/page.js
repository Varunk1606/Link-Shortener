import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <main className="bg-blue-100">
        <section className="grid grid-cols-2 h-[55vh]">
          <div className="flex flex-col gap-5 items-center justify-center p-5">
            <p className="font-bold text-3xl">The best URL shortener in the Market</p>
            <p className=" px-25"> We are the most straightforward URL Shortener in the world. Most of the url shorteners will track you or ask you to give your details for login.</p>
            <div className="flex gap-3">
              <Link href="/shorten"><button className=" bg-blue-900 font-bold rounded-lg shadow-lg p-2 -py-1 text-white hover:bg-blue-800">Try Now</button></Link>
              <Link href="/about"><button className=" bg-blue-900 font-bold rounded-lg shadow-lg p-2 -py-1 text-white hover:bg-blue-800">About</button></Link>
            </div>
          </div>
          <div className="flex justify-start relative">
            <Image className="mix-blend-darken" src={"/vector.jpg"} alt="Image" fill={true} />
          </div>
        </section>
      </main>
    </>
  );
}
