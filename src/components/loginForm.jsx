import useForm from '../hooks/formHooks';
import {useUserContext} from '../hooks/contextHooks';

const LoginForm = () => {
  const initValues = {
    username: '',
    password: '',
  };
  const {handleLogin} = useUserContext();
  const doLogin = async () => {
    handleLogin(inputs);
  };
  const {inputs, handleInputChange, handleSubmit} = useForm(
    doLogin,
    initValues,
  );
  return (
    <>
      <h1 className="text-2xl font-bold my-6">Login</h1>
      <form onSubmit={handleSubmit} className="flex flex-col items-center gap-4">
        <div className="flex flex-col w-4/5">
          <label htmlFor="loginuser">Username</label>
          <input
            className="my-2.5 p-2.5 border border-[#ccc] rounded-md"
            name="username"
            type="text"
            id="loginuser"
            onChange={handleInputChange}
            autoComplete="username"
          />
        </div>
        <div className="flex flex-col w-4/5">
          <label htmlFor="loginpassword">Password</label>
          <input
            className="my-2.5 p-2.5 border border-[#ccc] rounded-md"
            name="password"
            type="password"
            id="loginpassword"
            onChange={handleInputChange}
            autoComplete="current-password"
          />
        </div>
        <button
          type="submit"
          className="my-2.5 p-2.5 rounded-md bg-[#363636] text-white hover:bg-[#111111]"
        >
          Login
        </button>
      </form>
    </>
  );
};

export default LoginForm;