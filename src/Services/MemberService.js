import axios from "axios";

const BASE_URL = "http://localhost:8080/api/members";

export const registerMember = async (memberData) => {
  try {
    const response = await axios.post(`${BASE_URL}/register`, memberData);
    return response.data;
  } catch (error) {
    console.error("Failed to register member:", error);
    if (error.response) {
      throw error.response.data || error.response.statusText;
    }
    throw error.message || "Network error while registering member.";
  }
};

export const getAllMembers = async () => {
  try {
    const response = await axios.get(BASE_URL);
    return response.data;
  } catch (error) {
    console.error("Failed to fetch members:", error);
    if (error.response) {
      throw error.response.data || error.response.statusText;
    }
    throw error.message || "Network error while fetching members.";
  }
};

export const getMemberById = async (id) => {
  try {
    const response = await axios.get(`${BASE_URL}/${id}`);
    return response.data;
  } catch (error) {
    console.error("Failed to fetch member:", error);
    if (error.response) {
      throw error.response.data || error.response.statusText;
    }
    throw error.message || "Network error while fetching member.";
  }
};

export const deleteMember = async (id) => {
  try {
    const response = await axios.delete(`${BASE_URL}/${id}`);
    return response.data;
  } catch (error) {
    console.error("Failed to delete member:", error);
    if (error.response) {
      throw error.response.data || error.response.statusText;
    }
    throw error.message || "Network error while deleting member.";
  }
};