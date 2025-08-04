import { useNavigate } from "react-router-dom";
import Buttons from "./UI/Buttons";
import { useTask } from "./UI/Context";
import Input from "./UI/Input";

function Login() {
  const { username, setUsername, password, setPassword, setIsAuthenticated } =
    useTask();

  const navigate = useNavigate();

  function validatePassword(password) {
    const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/;
    return regex.test(password);
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!username || !password) return;

    if (!validatePassword(password)) {
      console.log(
        "Password must contain at least one capital letter, one small letter, one number, , 8 length and one symbol ."
      );
      return;
    }
    // ⚠️ agar username w pass la DB wargeraw habw awa
    setIsAuthenticated(true);
    navigate("/home");
  }

  return (
    <section className="login max-w-[90.0rem]  h-[100dvh] mx-auto  flex justify-between py-[1rem] px-[2rem] items-center">
      <div className="max-w-[45rem]">
        <h1 className="text-[4rem] font-bold text-blue-600">
          Manage all your task in one place
        </h1>
      </div>

      <div className="box w-[35rem] h-[50rem] flex rounded-md justify-center px-[2rem] py-[1rem] flex-col  gap-10 shadow-md bg-white">
        <div className="flex flex-col text-center">
          <h3 className="text-blue-500 font-medium text-[4rem]">
            Welcome back
          </h3>
          <p className="font-medium opacity-60">
            keep all your credential safe
          </p>
        </div>
        <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
          <div className="flex flex-col gap-3">
            <span className="font-medium">username</span>
            <Input
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              style="primary"
              placeholder="abdullah yusuf"
              minLength={2}
              maxLength={30}
              required={true}
            />
          </div>

          <div className="flex flex-col gap-3">
            <span className="font-medium">password</span>
            <Input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style="primary"
              placeholder="********"
              minLength={8}
              maxLength={30}
              required={true}
            />
          </div>
          <span className="font-medium opacity-60">forgot password?</span>
          <div>
            <Buttons style="primary">log in</Buttons>
          </div>
        </form>
      </div>
    </section>
  );
}

export default Login;
