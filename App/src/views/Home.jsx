import MediaRow from '../components/MediaRow';
import {useState} from 'react';
import {useNavigate} from 'react-router';
import SingleView from '../components/SingleView';
import {useMedia} from '../hooks/apiHooks';

const Home = () => {
  const [selectedItem, setSelectedItem] = useState(null);
  const [editItem, setEditItem] = useState(null);
  const [editInputs, setEditInputs] = useState({
    title: '',
   description: '',
    }); 
  const {mediaArray, deleteMedia, modifyMedia} = useMedia();
  const navigate = useNavigate();
  const handleDelete = async (mediaId) => {
    const token = localStorage.getItem('token');
    await deleteMedia(mediaId, token);
    navigate(0);
  };
  const handleModify = (item) => {
  setEditItem(item);
  setEditInputs({
    title: item.title,
    description: item.description,
  });
  };
  return (
    <>
      <h2 className="text-2xl font-bold my-6">My Media</h2>
      {selectedItem && (
        <SingleView item={selectedItem} setSelectedItem={setSelectedItem} />
      )}
      {editItem && (
        <form
          onSubmit={async (event) => {
            event.preventDefault();
            const token = localStorage.getItem('token');
            await modifyMedia(editItem.media_id, editInputs, token);
            setEditItem(null);
           navigate(0);
         }}
          className="my-6 flex flex-col gap-3 max-w-md"
       >
          <input
            className="border p-2"
            value={editInputs.title}
            onChange={(event) =>
              setEditInputs({...editInputs, title: event.target.value})
            }
            placeholder="Title"
            required
          />
          <textarea
            className="border p-2"
           value={editInputs.description}
           onChange={(event) =>
             setEditInputs({...editInputs, description: event.target.value})
           }
            placeholder="Description"
         />
          <button className="bg-[#363636] text-white p-2" type="submit">
           Save changes
        </button>

         <button
            className="bg-gray-500 text-white p-2"
           type="button"
           onClick={() => setEditItem(null)}
          >
            Cancel
          </button>
       </form>
      )}
      <table className="w-full border-collapse">
        <thead>
          <tr>
            <th className="border border-[#ccc] p-4 text-center">Thumbnail</th>
            <th className="border border-[#ccc] p-4 text-center">Title</th>
            <th className="border border-[#ccc] p-4 text-center">Description</th>
            <th className="border border-[#ccc] p-4 text-center">Created</th>
            <th className="border border-[#ccc] p-4 text-center">Size</th>
            <th className="border border-[#ccc] p-4 text-center">Type</th>
          </tr>
        </thead>
        <tbody>
          {mediaArray.map((item) => (
            <MediaRow
              key={item.media_id}
              item={item}
              selectedItem={selectedItem}
              setSelectedItem={setSelectedItem}
              onDelete={handleDelete}
              onModify={handleModify}
            />
          ))}
        </tbody>
      </table>
    </>
  );
};

export default Home;