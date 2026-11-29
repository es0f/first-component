import {useState} from 'react';
import useForm from '../hooks/formHooks';
import {useNavigate} from 'react-router';
import {useFile, useMedia} from '../hooks/apiHooks';

const Upload = () => {
  const navigate = useNavigate();
  const {postFile} = useFile();
  const {postMedia} = useMedia();
  const [file, setFile] = useState(null);

  const doUpload = async () => {
    try {
      const token = localStorage.getItem('token');
      const fileData = await postFile(file, token);
      await postMedia(fileData, inputs, token);
      navigate('/');
    } catch (e) {
      console.log(e.message);
    }
  };

  const {handleSubmit, handleInputChange, inputs} = useForm(doUpload, {
    title: '',
    description: '',
  });

  const handleFileChange = (evt) => {
    if (evt.target.files) {
      setFile(evt.target.files[0]);
    }
  };

  return (
    <>
      <h1 className="text-2xl font-bold my-6">Upload</h1>
      <form onSubmit={handleSubmit} className="flex flex-col items-center gap-4">
        <div className="flex flex-col w-4/5">
          <label htmlFor="title">Title</label>
          <input
            className="my-2.5 p-2.5 border border-[#ccc] rounded-md"
            name="title"
            type="text"
            id="title"
            onChange={handleInputChange}
          />
        </div>
        <div className="flex flex-col w-4/5">
          <label htmlFor="description">Description</label>
          <textarea
            className="my-2.5 p-2.5 border border-[#ccc] rounded-md"
            name="description"
            rows={5}
            id="description"
            onChange={handleInputChange}
          />
        </div>
        <div className="flex flex-col w-4/5">
          <label htmlFor="file">File</label>
          <input
            className="my-2.5"
            name="file"
            type="file"
            id="file"
            accept="image/*, video/*"
            onChange={handleFileChange}
          />
        </div>
        <img
          className="w-[200px] h-[200px] object-cover rounded-md"
          src={
            file
              ? URL.createObjectURL(file)
              : 'https://placehold.co/200?text=Choose+image'
          }
          alt="preview"
        />
        <button
          type="submit"
          disabled={!(file && inputs.title.length > 3)}
          className="my-2.5 p-2.5 rounded-md bg-[#363636] text-white hover:bg-[#111111] disabled:opacity-50"
        >
          Upload
        </button>
      </form>
    </>
  );
};

export default Upload;
