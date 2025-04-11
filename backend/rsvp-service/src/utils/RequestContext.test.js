const { expect } = require('chai');
const sinon = require('sinon');
const requestContext = require('../../src/utils/RequestContext');

describe('RequestContext', () => {
  let req, res, next;

  beforeEach(() => {
    req = {};
    res = {};
    next = sinon.spy();
  });

  afterEach(() => {
    sinon.restore();
  });

  describe('middleware', () => {
    it('should call next() to continue the request chain', () => {
      requestContext.middleware(req, res, next);
      expect(next.calledOnce).to.be.true;
    });
  });

  describe('get and set methods', () => {
    it('should throw an error when get/set used outside of a request context', () => {
      expect(() => requestContext.set('test', 'value')).to.throw('RequestContext.set called outside of a request context');
      expect(() => requestContext.get('test')).to.throw('RequestContext.get called outside of a request context');
      expect(() => requestContext.has('test')).to.throw('RequestContext.has called outside of a request context');
    });

    it('should get and set values correctly within a request context', (done) => {
      requestContext.middleware(req, res, () => {
        try {
          // Set values
          requestContext.set('testKey', 'testValue');
          requestContext.set('objectKey', { foo: 'bar' });

          // Get values
          expect(requestContext.get('testKey')).to.equal('testValue');
          expect(requestContext.get('objectKey')).to.deep.equal({ foo: 'bar' });
          expect(requestContext.get('nonExistentKey')).to.be.undefined;

          // Check has
          expect(requestContext.has('testKey')).to.be.true;
          expect(requestContext.has('nonExistentKey')).to.be.false;

          done();
        } catch (error) {
          done(error);
        }
      });
    });
  });

  describe('organization context methods', () => {
    it('should set and get organization correctly', (done) => {
      const organization = { 
        id: 'org-123', 
        name: 'Test Organization'
      };

      requestContext.middleware(req, res, () => {
        try {
          requestContext.setOrganization(organization);
          
          expect(requestContext.getOrganization()).to.deep.equal(organization);
          expect(requestContext.getOrganizationId()).to.equal('org-123');
          
          done();
        } catch (error) {
          done(error);
        }
      });
    });
  });

  describe('event context methods', () => {
    it('should set and get event correctly', (done) => {
      const event = { 
        id: 'event-123', 
        title: 'Test Event'
      };

      requestContext.middleware(req, res, () => {
        try {
          requestContext.setEvent(event);
          
          expect(requestContext.getEvent()).to.deep.equal(event);
          expect(requestContext.getEventId()).to.equal('event-123');
          
          done();
        } catch (error) {
          done(error);
        }
      });
    });
  });

  describe('user context methods', () => {
    it('should set and get user correctly', (done) => {
      const user = { 
        id: 'user-123', 
        name: 'Test User'
      };

      requestContext.middleware(req, res, () => {
        try {
          requestContext.setUser(user);
          
          expect(requestContext.getUser()).to.deep.equal(user);
          expect(requestContext.getUserId()).to.equal('user-123');
          
          done();
        } catch (error) {
          done(error);
        }
      });
    });
  });
});