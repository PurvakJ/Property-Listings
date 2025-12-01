// Replace with your actual Google Apps Script Web App URL
const API_URL = 'https://script.google.com/macros/s/AKfycbyJZygXAK4-j0Pw_Dxrc6PlG6vxVSoxmLXRqqBgSD9y_B3d0qa-D8k9w76Zta8hC1qVbQ/exec';

class ApiService {
    // Convert object to URL-encoded form data
    toFormData(obj) {
      const formData = new URLSearchParams();
      for (const key in obj) {
        if (obj[key] !== undefined && obj[key] !== null) {
          // Handle arrays (like images) by converting to JSON string
          if (Array.isArray(obj[key])) {
            formData.append(key, JSON.stringify(obj[key]));
          } else {
            formData.append(key, obj[key]);
          }
        }
      }
      return formData;
    }
  
    async request(data) {
      try {
        const formData = this.toFormData(data);
        
        console.log('Sending request to:', API_URL);
        console.log('Request data:', data);
        
        const response = await fetch(API_URL, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
          },
          body: formData
        });
  
        console.log('Response status:', response.status);
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
  
        const result = await response.json();
        console.log('Response result:', result);
        
        return result;
        
      } catch (error) {
        console.error('API request failed:', error);
        throw error;
      }
    }

  // User methods
  async signup(userData) {
    return this.request({
      action: 'signup',
      Name: userData.name,
      Email: userData.email,
      Phone: userData.phone,
      Password: userData.password
    });
  }

  async login(email, password) {
    return this.request({
      action: 'login',
      Email: email,
      Password: password
    });
  }

  // Add forgot password method
  async forgotPassword(email) {
    return this.request({
      action: 'forgotPassword',
      Email: email
    });
  }

  // Add reset password method (for future use)
  async resetPassword(token, newPassword) {
    return this.request({
      action: 'resetPassword',
      Token: token,
      NewPassword: newPassword
    });
  }

  async addProperty(propertyData) {
    return this.request({
      action: 'addProperty',
      Title: propertyData.title,
      Description: propertyData.description,
      Type: propertyData.type,
      Category: propertyData.category,
      Price: propertyData.price,
      Location: propertyData.location,
      Area: propertyData.area,
      Bedroom: propertyData.bedroom,
      Bathrooms: propertyData.bathrooms,
      Amenities: propertyData.amenities,
      Images: propertyData.images, // This will be automatically converted to JSON string
      ContactInfo: propertyData.contactInfo,
      UserId: propertyData.userId,
      UserName: propertyData.userName,
      UserEmail: propertyData.userEmail,
      UserPhone: propertyData.userPhone
    });
  }

  async getProperties() {
    try {
      const response = await fetch(API_URL, {
        method: 'GET'
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('Failed to fetch properties:', error);
      throw error;
    }
  }

  async getUserProperties(userId) {
    return this.request({
      action: 'getUserProperties',
      UserId: userId
    });
  }

  // Property methods
  async getPropertyById(propertyId) {
    return this.request({
      action: 'getPropertyById',
      PropertyId: propertyId
    });
  }
  
  async updateProperty(propertyId, propertyData) {
    return this.request({
      action: 'updateProperty',
      PropertyId: propertyId,
      Title: propertyData.title,
      Description: propertyData.description,
      Type: propertyData.type,
      Category: propertyData.category,
      Price: propertyData.price,
      Location: propertyData.location,
      Area: propertyData.area,
      Bedroom: propertyData.bedroom,
      Bathrooms: propertyData.bathrooms,
      Amenities: propertyData.amenities,
      Images: propertyData.images, // This will be automatically converted to JSON string
      ContactInfo: propertyData.contactInfo
    });
  }
  
  async deleteProperty(propertyId) {
    return this.request({
      action: 'deleteProperty',
      PropertyId: propertyId
    });
  }

  // Search and filter methods
  async searchProperties(filters = {}) {
    return this.request({
      action: 'searchProperties',
      ...filters
    });
  }

  // User profile methods
  async updateProfile(userId, userData) {
    return this.request({
      action: 'updateProfile',
      UserId: userId,
      Name: userData.name,
      Phone: userData.phone,
      Email: userData.email
    });
  }

  // Contact methods
  async contactOwner(propertyId, fromEmail, message) {
    return this.request({
      action: 'contactOwner',
      PropertyId: propertyId,
      FromEmail: fromEmail,
      Message: message
    });
  }
}

export default new ApiService();