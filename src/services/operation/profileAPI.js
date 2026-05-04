import { toast } from "react-hot-toast"
import { apiConnector } from "../apiconnector"
import { profileEndpoints } from "../api"

const { GET_USER_DETAILS_API } = profileEndpoints

export function getUserDetails(token) {
  return async (dispatch) => {
    try {
      const response = await apiConnector("GET", GET_USER_DETAILS_API, null, {
        Authorization: `Bearer ${token}`,
      })
      console.log("GET_USER_DETAILS API RESPONSE............", response)

      if (!response?.data?.success) {
        throw new Error("Could Not Get User Details")
      }

      // Assuming response.data.user has populated additionalDetails
      const userImage = response.data.user.image 
        ? response.data.user.image
        : `https://api.dicebear.com/5.x/initials/svg?seed=${response.data.user.firstName} ${response.data.user.lastName}`

      dispatch({
        type: "SET_USER", 
        payload: { ...response.data.user, image: userImage }
      })

      return response.data.user
    } catch (error) {
      console.log("GET_USER_DETAILS_API ERROR............", error)
      toast.error("Could Not Get User Details")
    }
  }
}

