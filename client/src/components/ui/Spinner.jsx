export default function Spinner({ size = 'md' }) {
  const s = { sm: 'h-5 w-5 border-2', md: 'h-10 w-10 border-4', lg: 'h-16 w-16 border-4' }[size];
  return (
    <div className="flex justify-center items-center py-12">
      <div className={`animate-spin rounded-full border-brand border-t-transparent ${s}`}></div>
    </div>
  );
}
