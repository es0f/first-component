import Likes from './Likes';
const SingleView = (props) => {
  const {item, setSelectedItem} = props;
  return (
    <dialog
      open={Boolean(item)}
      className="fixed top-[5%] h-[90%] bg-black/80 text-white z-[9999] p-6"
    >
      <h2 className="text-2xl font-bold mb-4">{item.title}</h2>
      <p className="mb-4">{item.description}</p>
      <Likes mediaId={item.media_id} />
      {item.media_type.startsWith('image/') ? (
        <img
          src={item.filename}
          alt={item.title}
          className="h-[70%] max-w-full object-contain"
        />
      ) : (
        <video
          src={item.filename}
          controls
          className="h-[70%] max-w-full object-contain"
        />
      )}
      <button
        onClick={() => setSelectedItem(null)}
        className="my-2.5 p-2.5 rounded-md bg-[#363636] text-white hover:bg-[#111111]"
      >
        Close
      </button>
    </dialog>
  );
};

export default SingleView;