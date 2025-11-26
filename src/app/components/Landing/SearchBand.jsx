import BandInput from "./ui/BandInput";

export default function SearchBand() {
  return (
    <div className="flex flex-col items-center justify-center gap-8 bg-[#00977DE5] py-12 px-4 sm:px-8 md:px-12 lg:px-20">
      <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white max-w-[50rem] leading-snug text-center">
        Search among <span className="text-[#EBA300]">58340</span> courses and find your favorite course
      </h1>
      <div className="flex flex-col sm:flex-row gap-6 items-center">
        <BandInput />
        <p className="text-white/75 min-w-fit text-center sm:text-left">Or view the following courses...</p>
      </div>
    </div>
  );
}