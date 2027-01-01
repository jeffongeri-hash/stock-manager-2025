import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  resolveDirection,
  storeDirection,
  stripDesignPrefix,
  withDirectionPath,
  type DesignDirection,
} from "./direction";

type Ctx = {
  direction: DesignDirection;
  setDirection: (next: DesignDirection) => void;
  prefixed: boolean;
};

const DirectionContext = createContext<Ctx>({
  direction: "a",
  setDirection: () => undefined,
  prefixed: false,
});

export function useDesignDirection() {
  return useContext(DirectionContext);
}

export function DirectionProvider({ children }: { children: ReactNode }) {
  const location = useLocation();
  const navigate = useNavigate();
  const prefixed = Boolean(stripDesignPrefix(location.pathname).direction);
  const [direction, setDirectionState] = useState<DesignDirection>(() =>
    resolveDirection(location.pathname, location.search),
  );

  useEffect(() => {
    const next = resolveDirection(location.pathname, location.search);
    setDirectionState(next);
    storeDirection(next);
    document.documentElement.dataset.dir = next;
  }, [location.pathname, location.search]);

  const value = useMemo<Ctx>(
    () => ({
      direction,
      prefixed,
      setDirection: (next) => {
        storeDirection(next);
        setDirectionState(next);
        document.documentElement.dataset.dir = next;
        const path = stripDesignPrefix(location.pathname).pathname;
        const target = prefixed ? withDirectionPath(path, next, true) : path;
        const params = new URLSearchParams(location.search);
        params.set("dir", next);
        navigate({ pathname: target, search: params.toString() }, { replace: true });
      },
    }),
    [direction, prefixed, location.pathname, location.search, navigate],
  );

  return <DirectionContext.Provider value={value}>{children}</DirectionContext.Provider>;
}

export function DirectionSwitcher() {
  const { direction, setDirection } = useDesignDirection();
  return (
    <div className="dir-switch" role="group" aria-label="Design direction">
      {(["a", "b", "c"] as const).map((id) => (
        <button
          key={id}
          type="button"
          className="dir-switch-btn"
          aria-pressed={direction === id}
          onClick={() => setDirection(id)}
        >
          {id.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
