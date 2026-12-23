"use client";

export default function PageWrapper({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="bg-white text-black dark:bg-black dark:text-white min-h-screen transition-colors">
      {children}
    </div>
  );
}
