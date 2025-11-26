export default function Layout({ children }) {
  return (
    <div className=" flex mx-8 gap-4 flex-col mb-[1%] rounded-lg bg-white shadow-lg">
      {children}
    </div>
  );
}
