const { AsyncLocalStorage } = require('async_hooks');

/**
 * RequestContext - Provides a way to store and access request-specific data 
 * throughout the request lifecycle using AsyncLocalStorage
 */
class RequestContext {
  constructor() {
    this.asyncLocalStorage = new AsyncLocalStorage();
  }

  /**
   * Middleware to initialize the request context
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @param {Function} next - Express next function
   */
  middleware(req, res, next) {
    // Initialize an empty context store
    const store = new Map();
    
    // Run the rest of the request within this context
    this.asyncLocalStorage.run(store, () => {
      next();
    });
  }

  /**
   * Set a value in the current request context
   * @param {string} key - The key to store the value under
   * @param {any} value - The value to store
   */
  set(key, value) {
    const store = this.asyncLocalStorage.getStore();
    if (!store) {
      throw new Error('RequestContext.set called outside of a request context');
    }
    store.set(key, value);
  }

  /**
   * Get a value from the current request context
   * @param {string} key - The key to retrieve
   * @returns {any} The stored value, or undefined if not found
   */
  get(key) {
    const store = this.asyncLocalStorage.getStore();
    if (!store) {
      throw new Error('RequestContext.get called outside of a request context');
    }
    return store.get(key);
  }

  /**
   * Check if a key exists in the current request context
   * @param {string} key - The key to check
   * @returns {boolean} True if the key exists, false otherwise
   */
  has(key) {
    const store = this.asyncLocalStorage.getStore();
    if (!store) {
      throw new Error('RequestContext.has called outside of a request context');
    }
    return store.has(key);
  }

  /**
   * Set the current organization in the request context
   * @param {Object} organization - The organization object
   */
  setOrganization(organization) {
    this.set('organization', organization);
    this.set('organizationId', organization.id);
  }

  /**
   * Get the current organization from the request context
   * @returns {Object} The organization object
   */
  getOrganization() {
    return this.get('organization');
  }

  /**
   * Get the current organization ID from the request context
   * @returns {string} The organization ID
   */
  getOrganizationId() {
    return this.get('organizationId');
  }

  /**
   * Set the current event in the request context
   * @param {Object} event - The event object
   */
  setEvent(event) {
    this.set('event', event);
    this.set('eventId', event.id);
  }

  /**
   * Get the current event from the request context
   * @returns {Object} The event object
   */
  getEvent() {
    return this.get('event');
  }

  /**
   * Get the current event ID from the request context
   * @returns {string} The event ID
   */
  getEventId() {
    return this.get('eventId');
  }

  /**
   * Set the current user in the request context
   * @param {Object} user - The user object
   */
  setUser(user) {
    this.set('user', user);
    this.set('userId', user.id);
  }

  /**
   * Get the current user from the request context
   * @returns {Object} The user object
   */
  getUser() {
    return this.get('user');
  }

  /**
   * Get the current user ID from the request context
   * @returns {string} The user ID
   */
  getUserId() {
    return this.get('userId');
  }
}

// Create a singleton instance
const requestContext = new RequestContext();

module.exports = requestContext;