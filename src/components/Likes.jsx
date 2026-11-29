import {useState, useEffect} from 'react';
import {useLike} from '../hooks/apiHooks';
import {useUserContext} from '../hooks/contextHooks';

const Likes = ({mediaId}) => {
  const [likeCount, setLikeCount] = useState(0);
  const [userLike, setUserLike] = useState(null);
  const {user} = useUserContext();
  const {postLike, deleteLike, getLikeCountByMediaId, getLikeByUser} =
    useLike();
  const token = localStorage.getItem('token');

  const getLikes = async () => {
    try {
      const count = await getLikeCountByMediaId(mediaId);
      setLikeCount(count.count);
      if (user && token) {
        const likes = await getLikeByUser(token);
        const foundLike = likes.find(
          (like) => like.media_id === mediaId,
        );
        setUserLike(foundLike || null);
      }
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    getLikes();
  }, [mediaId, user]);

  const handleLike = async () => {
    if (userLike) {
      await deleteLike(userLike.like_id, token);
    } else {
      await postLike(mediaId, token);
    }
    getLikes();
  };
  return (
    <div className="my-4">
      <button
        onClick={handleLike}
        disabled={!user}
        className="bg-[#363636] text-white p-2 hover:bg-[#111111] disabled:opacity-50"
      >
        {userLike ? '♥ Liked' : '♡ Like'} ({likeCount})
      </button>
    </div>
  );
};

export default Likes;
