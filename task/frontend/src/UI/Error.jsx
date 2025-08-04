import { useNavigate, useRouteError } from "react-router-dom";
import Buttons from "./Buttons";

function Error() {
  const navigate = useNavigate();
  const error = useRouteError();
  return (
    <aside className="h-[100dvh] bg-stone-200 flex items-center justify-center">
      <div className="w-[30rem] flex flex-col gap-6">
        <h2 className="text-blue-500 font-semibold">
          {error.data || error.message}
        </h2>
        <Buttons style="primary" onClick={() => navigate(-1)}>
          back
        </Buttons>
      </div>
    </aside>
  );
}

export default Error;
