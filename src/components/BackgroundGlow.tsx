export default function BackgroundGlow() {
  return (
    <>
      <div className="absolute top-[-250px] left-[-250px] h-[600px] w-[600px] rounded-full bg-cyan-500/10 blur-3xl" />

      <div className="absolute bottom-[-300px] right-[-250px] h-[600px] w-[600px] rounded-full bg-blue-500/10 blur-3xl" />
    </>
  );
}