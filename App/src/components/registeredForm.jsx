import useForm from '../hooks/formHooks';
import {useUser} from '../hooks/apiHooks';

const RegisterForm = () => {
  const initValues = {
    username: '',
    password: '',
    email: '',
  };
  const {postUser} = useUser();
  const doRegister = async () => {
    const result = await postUser(inputs);
    console.log(result);
  };
  const {inputs, handleInputChange, handleSubmit} = useForm(
    doRegister,
    initValues,
  );
  return (
    <>
      <h1 className="text-2xl font-bold my-6">Register</h1>
      <form onSubmit={handleSubmit} className="flex flex-col items-center gap-4">
        <div className="flex flex-col w-4/5">
          <label htmlFor="registeruser">Username</label>
          <input
            className="my-2.5 p-2.5 border border-[#ccc] rounded-md"
            name="username"
            type="text"
            id="registeruser"
            onChange={handleInputChange}
          />
        </div>
        <div className="flex flex-col w-4/5">
          <label htmlFor="registerpassword">Password</label>
          <input
            className="my-2.5 p-2.5 border border-[#ccc] rounded-md"
            name="password"
            type="password"
            id="registerpassword"
            onChange={handleInputChange}
          />
        </div>
        <div className="flex flex-col w-4/5">
          <label htmlFor="registeremail">Email</label>
          <input
            className="my-2.5 p-2.5 border border-[#ccc] rounded-md"
            name="email"
            type="email"
            id="registeremail"
            onChange={handleInputChange}
          />
        </div>
        <button
          type="submit"
          className="my-2.5 p-2.5 rounded-md bg-[#363636] text-white hover:bg-[#111111]"
        >
          Register
        </button>
      </form>
    </>
  );
};

export default RegisterForm;