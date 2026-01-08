const Loader = () => {
  return (
    <div className="flex items-center justify-center min-h-75">
      <div className="flex flex-col items-center gap-4">
        {/* Spinner */}
        <div className="w-10 h-10 border-4 border-zinc-800 border-t-primary rounded-full animate-spin" />

        {/* Text */}
        <p className="text-sm text-zinc-400">
          Loading...
        </p>
      </div>
    </div>
  );
};

export default Loader;
