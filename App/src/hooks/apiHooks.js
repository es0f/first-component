
import {useState, useEffect} from 'react';
import {fetchData} from '../utils/fetchdata';

const useMedia = () => {
  const [mediaArray, setMediaArray] = useState([]);
  useEffect(() => {
    const getMedia = async () => {
      try {
        const json = await fetchData(
          import.meta.env.VITE_MEDIA_API + '/media',
        );
        setMediaArray(json);
      } catch (error) {
        console.log(error);
      }
    };
    getMedia();
  }, []);
  const postMedia = async (file, inputs, token) => {
    const {media_id, user_id, thumbnail, created_at, ...fileData} = file;
    const mediaData = {
      ...file,
      title: inputs.title,
      description: inputs.description,
    };
    const fetchOptions = {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(mediaData),
    };
    try {
      const result = await fetchData(
        import.meta.env.VITE_MEDIA_API + '/media',
        fetchOptions,
      );
      return result;
    } catch (error) {
      console.log(error);
    }
  };

  return {mediaArray, postMedia};
};

const useAuthentication = () => {
  const postLogin = async (inputs) => {
    const fetchOptions = {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(inputs),
    };

    try {
      const loginResult = await fetchData(
        import.meta.env.VITE_AUTH_API + '/auth/login',
        fetchOptions,
      );
      console.log(loginResult);
      return loginResult;
    } catch (error) {
      console.log(error);
    }
  };

  return {postLogin};
};

const useUser = () => {
  const getUserByToken = async (token) => {
    const fetchOptions = {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };

    try {
      const user = await fetchData(
        import.meta.env.VITE_AUTH_API + '/users/token',
        fetchOptions,
      );
      return user;
    } catch (error) {
      console.log(error);
    }
  };
  const postUser = async (inputs) => {
  const fetchOptions = {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(inputs),
  };

  try {
    const result = await fetchData(
      import.meta.env.VITE_AUTH_API + '/users',
      fetchOptions,
    );
    return result;} 
    catch (error) {
    console.log(error);
    } 
    };
  return {getUserByToken, postUser};
};
const useFile = () => {
  const postFile = async (file, token) => {
    const formData = new FormData();
    formData.append('file', file);

    const fetchOptions = {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    };

    try {
      const result = await fetchData(
        import.meta.env.VITE_UPLOAD_SERVER,
        fetchOptions,
      );
      return result;
    } catch (error) {
      console.log(error);
    }
  };
  return {postFile};
};

export {useUser, useMedia, useAuthentication, useFile};    

