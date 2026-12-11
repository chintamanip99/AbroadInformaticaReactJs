// Every API call in the app lives in this file.
export const BASE_URL = 'https://patilcm.pythonanywhere.com';

const getPostsChannel_0 = (token) =>
  fetch(`${BASE_URL}/posts/channel/0`, {
    method: 'GET',
    headers: { Authorization: `Token ${token}` },
  });

const getPage = (url, token) =>
  fetch(url, {
    method: 'GET',
    headers: { Authorization: `Token ${token}` },
  });

const getContentDetailedContent = (type, id) =>
  fetch(`${BASE_URL}/content/detailed_content/${type}/${id}`, {
    method: 'GET',
  });

const postContentComment = (post_id, token, body) =>
  fetch(`${BASE_URL}/content/comment/${post_id}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Token ${token}` },
    body,
  });

const getContentComment = (post_id, token) =>
  fetch(`${BASE_URL}/content/comment/${post_id}`, {
    method: 'GET',
    headers: { Authorization: `Token ${token}` },
  });

const postContentLike = (id, token) =>
  fetch(`${BASE_URL}/content/like/${id}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Token ${token}` },
  });

const getContentLike = (id, token) =>
  fetch(`${BASE_URL}/content/like/${id}`, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json', Authorization: `Token ${token}` },
  });

const putContentLike = (post_id, token) =>
  fetch(`${BASE_URL}/content/like/${post_id}`, {
    method: 'PUT',
    headers: { Authorization: `Token ${token}` },
  });

const getContentContent = () =>
  fetch(`${BASE_URL}/content/content`, {
    method: 'GET',
  });

const getPublicPage = (url) =>
  fetch(url, {
    method: 'GET',
  });

const putPostsPost = (id, token) =>
  fetch(`${BASE_URL}/posts/post/${id}`, {
    method: 'PUT',
    headers: { Authorization: `Token ${token}` },
  });

const postPostsComment = (post_id, token, body) =>
  fetch(`${BASE_URL}/posts/comment/${post_id}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Token ${token}` },
    body,
  });

const getPostsComment = (post_id, token) =>
  fetch(`${BASE_URL}/posts/comment/${post_id}`, {
    method: 'GET',
    headers: { Authorization: `Token ${token}` },
  });

const postPostsLike = (id, token) =>
  fetch(`${BASE_URL}/posts/like/${id}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Token ${token}` },
  });

const getPostsLike = (id, token) =>
  fetch(`${BASE_URL}/posts/like/${id}`, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json', Authorization: `Token ${token}` },
  });

const putPostsLike = (post_id, token) =>
  fetch(`${BASE_URL}/posts/like/${post_id}`, {
    method: 'PUT',
    headers: { Authorization: `Token ${token}` },
  });

const getPostsPost_0 = (token) =>
  fetch(`${BASE_URL}/posts/post/0`, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json', Authorization: `Token ${token}` },
  });

const getProfilesVerifyOtp = (token) =>
  fetch(`${BASE_URL}/profiles/verify_otp/`, {
    method: 'GET',
    headers: { Authorization: `Token ${token}` },
  });

const postProfilesVerifyOtp = (token, body) =>
  fetch(`${BASE_URL}/profiles/verify_otp/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Token ${token}` },
    body,
  });

const getContentFullContent = (type, cat_id) =>
  fetch(`${BASE_URL}/content/full_content/${type}/${cat_id}`, {
    method: 'GET',
  });

const postProfilesLoginUser = (body) =>
  fetch(`${BASE_URL}/profiles/login_user/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body,
  });

const putProfilesRegisterUser = (token, body) =>
  fetch(`${BASE_URL}/profiles/register_user/`, {
    method: 'PUT',
    headers: { Authorization: `Token ${token}` },
    body,
  });

const getProfilesRegisterUser = (token) =>
  fetch(`${BASE_URL}/profiles/register_user/`, {
    method: 'GET',
    headers: { Authorization: `Token ${token}` },
  });

const postProfilesRegisterUser = (body) =>
  fetch(`${BASE_URL}/profiles/register_user/`, {
    method: 'POST',
    body,
  });

const getContentFullContent_1 = (id) =>
  fetch(`${BASE_URL}/content/full_content/1/${id}`, {
    method: 'GET',
  });

const getContentFullContent_0_0 = () =>
  fetch(`${BASE_URL}/content/full_content/0/0`, {
    method: 'GET',
  });

const postPostsPost_0 = (token, body) =>
  fetch(`${BASE_URL}/posts/post/0`, {
    method: 'POST',
    headers: { Authorization: `Token ${token}` },
    body,
  });

const putPostsChannel_0 = (token) =>
  fetch(`${BASE_URL}/posts/channel/0`, {
    method: 'PUT',
    headers: { Authorization: `Token ${token}` },
  });

const postPostsChannel_1 = (token, body) =>
  fetch(`${BASE_URL}/posts/channel/1`, {
    method: 'POST',
    headers: { Authorization: `Token ${token}` },
    body,
  });

const postPostsChannel_0 = (token, body) =>
  fetch(`${BASE_URL}/posts/channel/0`, {
    method: 'POST',
    headers: { Authorization: `Token ${token}` },
    body,
  });

const getCategoryMenu = (cat_id) =>
  fetch(`${BASE_URL}/content/full_content/1/${cat_id}`, {
    method: 'GET',
  });

const getPostsSearchQuery = (q, token) =>
  fetch(`${BASE_URL}/posts/search?search=${q}`, {
    method: 'GET',
    headers: { Authorization: `Token ${token}` },
  });

const getContentSearchQuery = (q) =>
  fetch(`${BASE_URL}/content/search?search=${q}`, {
    method: 'GET',
  });

export default {
  getPostsChannel_0,
  getPage,
  getContentDetailedContent,
  postContentComment,
  getContentComment,
  postContentLike,
  getContentLike,
  putContentLike,
  getContentContent,
  getPublicPage,
  putPostsPost,
  postPostsComment,
  getPostsComment,
  postPostsLike,
  getPostsLike,
  putPostsLike,
  getPostsPost_0,
  getProfilesVerifyOtp,
  postProfilesVerifyOtp,
  getContentFullContent,
  postProfilesLoginUser,
  putProfilesRegisterUser,
  getProfilesRegisterUser,
  postProfilesRegisterUser,
  getContentFullContent_1,
  getContentFullContent_0_0,
  postPostsPost_0,
  putPostsChannel_0,
  postPostsChannel_1,
  postPostsChannel_0,
  getCategoryMenu,
  getPostsSearchQuery,
  getContentSearchQuery,
};
