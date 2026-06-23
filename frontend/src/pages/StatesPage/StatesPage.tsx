import AllStatesList from "./AllStatesList";
import HighlightedStatesList from "./HighlightedStatesList";
import StateDetails from "./StateDetails";

export default function MainPage() {
  return (
    <div className="h-dvh flex justify-center p-4">
      <div className="w-full max-w-[900px] flex flex-col h-full">
        <h1 className="text-2xl font-bold text-800 pb-4 text-white">
          USA States
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-full min-h-[600px] min-h-0">
          <div className="grid grid-rows-2 gap-4 h-full min-h-0">
            <AllStatesList />
            <HighlightedStatesList />
          </div>
          <StateDetails />
        </div>
      </div>
    </div>
  );
}
