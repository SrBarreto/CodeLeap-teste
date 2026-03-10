import axios from "axios";

export const api = {
  baseUrl: "https://dev.codeleap.co.uk/careers/",

  async getPosts() {
    const response = await axios.get(this.baseUrl);
    return response.data;
  },

  async createPost(username, title, content) {
    return await axios.post(this.baseUrl, { username, title, content });
  },

  async updatePost(id, title, content) {
    return await axios.patch(`${this.baseUrl}${id}/`, { title, content });
  },

  async deletePost(id) {
    return await axios.delete(`${this.baseUrl}${id}/`);
  },
};
