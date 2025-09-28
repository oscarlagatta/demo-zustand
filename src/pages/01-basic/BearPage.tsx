import { WhiteCard } from '../../components';
import {useBearStore} from "../../stores/bears/bears.store.ts";
import {useShallow} from "zustand/react/shallow";

export const BearPage = () => {

  return (
      <>
        <h1>Bear Counter</h1>
        <p>Simple state management with Zustand</p>
        <hr />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">

          <BlackBears />

          <PolarBears />

          <PandaBears />

          <BearsDisplay />

        </div>
      </>
  );
};

const BlackBears = () => {
  const blackBears = useBearStore(state => state.blackBears);
  const increaseBlackBears = useBearStore(state => state.increaseBlackBears);

  return (
      <WhiteCard centered>
        <h2>Black Bears</h2>

        <div className="flex flex-col md:flex-row">
          <button onClick={() => increaseBlackBears(1)}> +1</button>
          <span className="text-3xl mx-2 lg:mx-10"> {blackBears} </span>
          <button onClick={() => increaseBlackBears(-1)}>-1</button>
        </div>

      </WhiteCard>
  )
}

const PolarBears = () => {
  const polarBears = useBearStore(state => state.polarBears);
  const increasePolarBears = useBearStore(state => state.increasePolarBears);

  return (
      <WhiteCard centered>
        <h2>Polar Bears</h2>

        <div className="flex flex-col md:flex-row">
          <button onClick={() => increasePolarBears(1)}> +1</button>
          <span className="text-3xl mx-2 lg:mx-10"> {polarBears} </span>
          <button onClick={() => increasePolarBears(-1)}>-1</button>
        </div>

      </WhiteCard>
  )
}

const PandaBears = () => {
  const pandaBears = useBearStore(state => state.pandaBears);
  const increasePandaBears = useBearStore(state => state.increasePandaBears);

  return (
      <WhiteCard centered>
        <h2>Panda Bears</h2>

        <div className="flex flex-col md:flex-row">
          <button onClick={() => increasePandaBears(1)}> +1</button>
          <span className="text-3xl mx-2 lg:mx-10"> {pandaBears} </span>
          <button onClick={() => increasePandaBears(-1)}>-1</button>
        </div>

      </WhiteCard>
  )
}

const BearsDisplay = () => {
    const bears = useBearStore(useShallow((state) => state.bears));
    const doNothing = useBearStore((state) => state.doNothing);
    const addBear = useBearStore((state) => state.addBear);
    const clearBears = useBearStore((state) => state.clearBears);
    return (
        <WhiteCard>
            <h1>Bears</h1>
            <button className="mt-2" onClick={doNothing}>
                Do Nothing
            </button>
            <button className="mt-2" onClick={addBear}>
                Add Bear
            </button>
            <button className="mt-2" onClick={clearBears}>
                Clear Bears
            </button>
            <pre>{JSON.stringify(bears, null, 2)}</pre>
        </WhiteCard>
    );
};