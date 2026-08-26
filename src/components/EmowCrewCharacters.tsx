export function EmowCrewCharacters() {
  return (
    <div className="flex justify-center gap-3 sm:gap-8 my-8 sm:my-12">
      {/* Character 1 */}
      <div className="flex flex-col items-center">
        <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-green-600 flex items-center justify-center text-2xl sm:text-4xl">
          🌱
        </div>
      </div>

      {/* Character 2 */}
      <div className="flex flex-col items-center">
        <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-purple-500 flex items-center justify-center text-2xl sm:text-4xl">
          ⚡
        </div>
      </div>

      {/* Character 3 */}
      <div className="flex flex-col items-center">
        <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-green-500 flex items-center justify-center text-2xl sm:text-4xl">
          🔋
        </div>
      </div>
    </div>
  );
}