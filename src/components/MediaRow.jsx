import PropTypes from 'prop-types';
import {Link} from 'react-router';
import {useUserContext} from '../hooks/contextHooks';

const MediaRow = (props) => {
  const {item, onDelete, onModify} = props;
  const {user} = useUserContext();
  const canEdit =
    user &&
    (user.user_id === item.user_id || user.level_name === 'Admin');  
  return (
    <tr key={item.media_id}>
      <td className="border border-[#ccc] p-4 text-center">
        <img
          className="w-[260px] h-[200px] object-cover"
          src={item.thumbnail}
          alt={item.title}
        />
      </td>
      <td className="border border-[#ccc] p-4 text-center">
        {item.title}
      </td>
      <td className="border border-[#ccc] p-4 text-center">
        {item.description}
      </td>
      <td className="border border-[#ccc] p-4 text-center">
        {new Date(item.created_at).toLocaleString('fi-FI')}
      </td>
      <td className="border border-[#ccc] p-4 text-center">
        {item.filesize}
      </td>
      <td className="border border-[#ccc] p-4 text-center">
        {item.media_type}
      </td>
      <td className="border border-[#ccc] p-4 text-center">
        <Link
          to="/single"
          state={{item}}
          className="bg-[#363636] text-white no-underline p-2 hover:bg-[#111111]"
        >
          Show
        </Link>
        {canEdit && (
          <>
          <button onClick={() => onModify(item)}
          className="bg-[#363636] text-white p-2 m-2 hover:bg-[#111111]">
            Modify
          </button>
          <button onClick={() => onDelete(item.media_id)}
          className="bg-[#363636] text-white p-2 m-2 hover:bg-[#111111]">
            Delete
          </button>
        </>
        )}
      </td>
    </tr>
  );
};

export default MediaRow;
MediaRow.propTypes = {
  item: PropTypes.object.isRequired,
};
