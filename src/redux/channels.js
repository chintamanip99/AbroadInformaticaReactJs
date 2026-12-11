const REQUEST = 'channels/request';
const SUCCESS = 'channels/success';
const FAILURE = 'channels/failure';

const FIRST_PAGE = 'https://patilcm.pythonanywhere.com/posts/channel/0';

// Thunk: an action creator that returns a function, so it can do async work
export const fetchChannels = (token, url = FIRST_PAGE) => async dispatch => {
  dispatch({ type: REQUEST });
  try {
    const resp = await fetch(url, {
      headers: { Authorization: `Token ${token}` },
    });
    if (!resp.ok) throw new Error(`Request failed (${resp.status})`);
    dispatch({ type: SUCCESS, payload: await resp.json() });
  } catch (error) {
    dispatch({ type: FAILURE, error: error.message });
  }
};

const initialState = { response: { results: [] }, loading: false, error: null };

export default function channelsReducer(state = initialState, action) {
  switch (action.type) {
    case REQUEST:
      return { ...state, loading: true, error: null };
    case SUCCESS:
      return { response: action.payload, loading: false, error: null };
    case FAILURE:
      return { ...state, loading: false, error: action.error };
    default:
      return state;
  }
}
