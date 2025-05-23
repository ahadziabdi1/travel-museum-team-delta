import { expect } from 'chai';
import sinon from 'sinon';
import museumService from '../services/museumService.js';
import * as museumController from '../controllers/museumController.js';


describe('museumController.getAllMuseums', () => {
    let req, res, sandbox;

    beforeEach(() => {
        sandbox = sinon.createSandbox();
        req = { query: {} };
        res = {
            status: sandbox.stub().returnsThis(),
            json: sandbox.stub()
        };
    });

    afterEach(() => {
        sandbox.restore();
    });

    it('should return 200 and museums data on success', async () => {
        const fakeResult = {
            data: [
                { id: 1, name: 'Museum A' },
                { id: 2, name: 'Museum B' }
            ],
            total: 2
        };
        sandbox.stub(museumService, 'getAllMuseums').resolves(fakeResult);

        await museumController.getAllMuseums(req, res);

        expect(res.status.calledWith(200)).to.be.true;
        expect(res.json.calledOnce).to.be.true;

        const responseArg = res.json.getCall(0).args[0];
        expect(responseArg).to.have.property('data').that.is.an('array').with.lengthOf(2);
        expect(responseArg.data[0]).to.include({ id: 1, name: 'Museum A' });
        expect(responseArg.data[1]).to.include({ id: 2, name: 'Museum B' });
        expect(responseArg).to.have.property('total', 2);
    });

    it('should return empty data array and zero total if no museums found', async () => {
        const fakeResult = { data: [], total: 0 };
        sandbox.stub(museumService, 'getAllMuseums').resolves(fakeResult);

        await museumController.getAllMuseums(req, res);

        const responseArg = res.json.getCall(0).args[0];
        expect(responseArg.data).to.be.an('array').that.is.empty;
        expect(responseArg.total).to.equal(0);
        expect(res.status.calledWith(200)).to.be.true;
    });

    it('should return 500 if service throws an error', async () => {
        sandbox.stub(museumService, 'getAllMuseums').rejects(new Error('Service failure'));

        await museumController.getAllMuseums(req, res);

        expect(res.status.calledWith(500)).to.be.true;
        expect(res.json.calledOnce).to.be.true;

        const arg = res.json.getCall(0).args[0];
        expect(arg).to.have.property('message', 'Error retrieving museums');
        expect(arg).to.have.property('error', 'Service failure');
    });

    it('should use default query params if invalid or missing', async () => {
        req.query.page = 'invalid';
        req.query.limit = 'invalid';
        req.query.search = undefined;

        const fakeResult = { data: ['museum'], total: 1 };
        const stub = sandbox.stub(museumService, 'getAllMuseums').resolves(fakeResult);

        await museumController.getAllMuseums(req, res);

        expect(stub.calledWith(1, 5, '')).to.be.true;

        expect(res.status.calledWith(200)).to.be.true;
        expect(res.json.calledWith(fakeResult)).to.be.true;
    });

    it('should forward correct query parameters to service when valid', async () => {
        req.query.page = '2';
        req.query.limit = '10';
        req.query.search = 'art';

        const fakeResult = { data: ['museum'], total: 1 };
        const stub = sandbox.stub(museumService, 'getAllMuseums').resolves(fakeResult);

        await museumController.getAllMuseums(req, res);

        expect(stub.calledWith(2, 10, 'art')).to.be.true;

        expect(res.status.calledWith(200)).to.be.true;
        expect(res.json.calledWith(fakeResult)).to.be.true;
    });

    it('should handle empty search string gracefully', async () => {
        req.query.search = '';

        const fakeResult = { data: ['museum'], total: 1 };
        const stub = sandbox.stub(museumService, 'getAllMuseums').resolves(fakeResult);

        await museumController.getAllMuseums(req, res);

        expect(stub.calledWith(1, 5, '')).to.be.true;
        expect(res.status.calledWith(200)).to.be.true;
        expect(res.json.calledWith(fakeResult)).to.be.true;
    });
});



describe('museumController.getMuseumById', () => {
    let req, res, sandbox;

    beforeEach(() => {
        sandbox = sinon.createSandbox();
        req = { params: {} };
        res = {
            status: sandbox.stub().returnsThis(),
            json: sandbox.stub()
        };
    });

    afterEach(() => {
        sandbox.restore();
    });

    it('should return 200 and museum data when museum exists', async () => {
        req.params.id = '123';
        const fakeMuseum = {
            id: '123',
            name: 'Test Museum',
            location: 'Test Location',
            description: 'A test museum'
        };
        sandbox.stub(museumService, 'getMuseumById').resolves(fakeMuseum);

        await museumController.getMuseumById(req, res);

        expect(museumService.getMuseumById.calledWith('123')).to.be.true;
        expect(res.status.calledWith(200)).to.be.true;
        expect(res.json.calledOnce).to.be.true;

        const responseArg = res.json.getCall(0).args[0];
        expect(responseArg).to.include({ id: '123', name: 'Test Museum' });
    });

    it('should return 404 and message if museum not found', async () => {
        req.params.id = '999';
        sandbox.stub(museumService, 'getMuseumById').resolves(null);

        await museumController.getMuseumById(req, res);

        expect(museumService.getMuseumById.calledWith('999')).to.be.true;
        expect(res.status.calledWith(404)).to.be.true;
        expect(res.json.calledWith({ message: 'Museum not found' })).to.be.true;
    });

    it('should return 500 and error message if service throws', async () => {
        req.params.id = 'error-id';
        sandbox.stub(museumService, 'getMuseumById').rejects(new Error('Database failure'));

        await museumController.getMuseumById(req, res);

        expect(museumService.getMuseumById.calledWith('error-id')).to.be.true;
        expect(res.status.calledWith(500)).to.be.true;
        expect(res.json.calledOnce).to.be.true;

        const errorResponse = res.json.getCall(0).args[0];
        expect(errorResponse).to.have.property('message', 'Error retrieving museum');
        expect(errorResponse).to.have.property('error', 'Database failure');
    });

    it('should handle numeric id parameter', async () => {
        req.params.id = 42; // number instead of string
        const fakeMuseum = { id: 42, name: 'Numeric ID Museum' };
        sandbox.stub(museumService, 'getMuseumById').resolves(fakeMuseum);

        await museumController.getMuseumById(req, res);

        expect(museumService.getMuseumById.calledWith(42)).to.be.true;
        expect(res.status.calledWith(200)).to.be.true;
        expect(res.json.calledWith(fakeMuseum)).to.be.true;
    });

    it('should handle special characters in id parameter', async () => {
        req.params.id = 'abc-123_special';
        const fakeMuseum = { id: 'abc-123_special', name: 'Special ID Museum' };
        sandbox.stub(museumService, 'getMuseumById').resolves(fakeMuseum);

        await museumController.getMuseumById(req, res);

        expect(museumService.getMuseumById.calledWith('abc-123_special')).to.be.true;
        expect(res.status.calledWith(200)).to.be.true;
        expect(res.json.calledWith(fakeMuseum)).to.be.true;
    });

    it('should handle very long id strings', async () => {
        const longId = 'a'.repeat(256);
        req.params.id = longId;
        const fakeMuseum = { id: longId, name: 'Long ID Museum' };
        sandbox.stub(museumService, 'getMuseumById').resolves(fakeMuseum);

        await museumController.getMuseumById(req, res);

        expect(museumService.getMuseumById.calledWith(longId)).to.be.true;
        expect(res.status.calledWith(200)).to.be.true;
        expect(res.json.calledWith(fakeMuseum)).to.be.true;
    });

    it('should return 500 if unexpected error occurs with id', async () => {
        req.params.id = null;
        sandbox.stub(museumService, 'getMuseumById').rejects(new Error('Unexpected error'));

        await museumController.getMuseumById(req, res);

        expect(res.status.calledWith(500)).to.be.true;
        expect(res.json.calledOnce).to.be.true;
        const errorResponse = res.json.getCall(0).args[0];
        expect(errorResponse).to.have.property('message', 'Error retrieving museum');
        expect(errorResponse).to.have.property('error', 'Unexpected error');
    });
});


describe('museumController.createMuseum', () => {
    let req, res, sandbox;

    beforeEach(() => {
        sandbox = sinon.createSandbox();

        req = {
            body: {
                museum_name: 'Test Museum',
                museum_location: 'Test Location',
                website: 'https://example.com',
                contact: '123456789',
                museum_description: 'A nice museum',
                latitude: 12.34,
                longitude: 56.78,
                museumPic_url: null
            },
            file: null,
            io: { emit: sandbox.spy() }
        };

        res = {
            status: sandbox.stub().returnsThis(),
            json: sandbox.stub()
        };
    });

    afterEach(() => {
        sandbox.restore();
    });

    it('should create museum with uploaded file and emit event', async () => {
        req.file = { filename: 'upload.jpg' };
        const createdMuseum = { id: 1, museum_name: 'Test Museum', museumPic_url: '/uploads/upload.jpg' };
        sandbox.stub(museumService, 'createMuseum').resolves(createdMuseum);

        await museumController.createMuseum(req, res);

        expect(museumService.createMuseum.calledOnce).to.be.true;
        expect(museumService.createMuseum.calledWithMatch({
            museumPic_url: '/uploads/upload.jpg'
        })).to.be.true;

        expect(req.io.emit.calledWith('museumCreated', createdMuseum)).to.be.true;
        expect(res.status.calledWith(201)).to.be.true;
        expect(res.json.calledWith(createdMuseum)).to.be.true;
    });

    it('should create museum with pasted URL if no file uploaded', async () => {
        req.body.museumPic_url = 'http://example.com/pic.jpg';
        const createdMuseum = { id: 2, museum_name: 'Test Museum', museumPic_url: 'http://example.com/pic.jpg' };
        sandbox.stub(museumService, 'createMuseum').resolves(createdMuseum);

        await museumController.createMuseum(req, res);

        expect(museumService.createMuseum.calledOnce).to.be.true;
        expect(museumService.createMuseum.calledWithMatch({
            museumPic_url: 'http://example.com/pic.jpg'
        })).to.be.true;

        expect(req.io.emit.calledWith('museumCreated', createdMuseum)).to.be.true;
        expect(res.status.calledWith(201)).to.be.true;
        expect(res.json.calledWith(createdMuseum)).to.be.true;
    });

    it('should create museum with null museumPic_url if none provided', async () => {
        req.file = null;
        req.body.museumPic_url = null;
        const createdMuseum = { id: 3, museum_name: 'Test Museum', museumPic_url: null };
        sandbox.stub(museumService, 'createMuseum').resolves(createdMuseum);

        await museumController.createMuseum(req, res);

        expect(museumService.createMuseum.calledOnce).to.be.true;
        expect(museumService.createMuseum.calledWithMatch({
            museumPic_url: null
        })).to.be.true;

        expect(req.io.emit.calledWith('museumCreated', createdMuseum)).to.be.true;
        expect(res.status.calledWith(201)).to.be.true;
        expect(res.json.calledWith(createdMuseum)).to.be.true;
    });

    it('should return 400 and error message if "already exists" error thrown', async () => {
        const error = new Error('Museum already exists');
        sandbox.stub(museumService, 'createMuseum').rejects(error);

        await museumController.createMuseum(req, res);

        expect(res.status.calledWith(400)).to.be.true;
        expect(res.json.calledWith({ error: error.message })).to.be.true;
    });

    it('should return 500 and internal server error for other errors', async () => {
        const error = new Error('Database failure');
        sandbox.stub(museumService, 'createMuseum').rejects(error);

        await museumController.createMuseum(req, res);

        expect(res.status.calledWith(500)).to.be.true;
        expect(res.json.calledWith({ error: 'Internal server error' })).to.be.true;
    });

    it('should not emit event if req.io is undefined', async () => {
        req.io = undefined;
        const createdMuseum = { id: 4, museum_name: 'Test Museum' };
        sandbox.stub(museumService, 'createMuseum').resolves(createdMuseum);

        await museumController.createMuseum(req, res);

        expect(res.status.calledWith(201)).to.be.true;
        expect(res.json.calledWith(createdMuseum)).to.be.true;
    });
});


describe('museumController.updateMuseum', () => {
    let req, res, sandbox;

    beforeEach(() => {
        sandbox = sinon.createSandbox();

        req = {
            params: { id: '123' },
            body: {
                museum_name: 'Updated Museum',
                museum_location: 'New Location',
                website: 'https://updated.com',
                contact: '987654321',
                museum_description: 'Updated description',
                latitude: 10.11,
                longitude: 20.22,
                museumPic_url: 'http://oldurl.com/pic.jpg'
            },
            file: null,
            io: { emit: sandbox.spy() }
        };

        res = {
            status: sandbox.stub().returnsThis(),
            json: sandbox.stub()
        };
    });

    afterEach(() => {
        sandbox.restore();
    });

    it('should update museum with new file and emit event', async () => {
        req.file = { filename: 'newpic.jpg' };
        const updatedMuseum = { id: '123', museum_name: 'Updated Museum', museumPic_url: '/uploads/newpic.jpg' };
        sandbox.stub(museumService, 'updateMuseum').resolves(updatedMuseum);

        await museumController.updateMuseum(req, res);

        expect(museumService.updateMuseum.calledOnce).to.be.true;
        expect(museumService.updateMuseum.calledWith(
            '123',
            sinon.match.has('museumPic_url', '/uploads/newpic.jpg')
        )).to.be.true;

        expect(req.io.emit.calledWith('museumUpdated', updatedMuseum)).to.be.true;
        expect(res.status.calledWith(200)).to.be.true;
        expect(res.json.calledWith(updatedMuseum)).to.be.true;
    });

    it('should update museum with pasted URL and emit event', async () => {
        req.body.museumPic_url = 'http://newurl.com/pic.jpg';
        const updatedMuseum = { id: '123', museum_name: 'Updated Museum', museumPic_url: 'http://newurl.com/pic.jpg' };
        sandbox.stub(museumService, 'updateMuseum').resolves(updatedMuseum);

        await museumController.updateMuseum(req, res);

        expect(museumService.updateMuseum.calledOnce).to.be.true;
        expect(museumService.updateMuseum.calledWith(
            '123',
            sinon.match.has('museumPic_url', 'http://newurl.com/pic.jpg')
        )).to.be.true;

        expect(req.io.emit.calledWith('museumUpdated', updatedMuseum)).to.be.true;
        expect(res.status.calledWith(200)).to.be.true;
        expect(res.json.calledWith(updatedMuseum)).to.be.true;
    });

    it('should clear museumPic_url if bodyPicUrl is empty string', async () => {
        req.body.museumPic_url = '';
        const updatedMuseum = { id: '123', museum_name: 'Updated Museum', museumPic_url: null };
        sandbox.stub(museumService, 'updateMuseum').resolves(updatedMuseum);

        await museumController.updateMuseum(req, res);

        expect(museumService.updateMuseum.calledWith(
            '123',
            sinon.match.has('museumPic_url', null)
        )).to.be.true;

        expect(req.io.emit.calledWith('museumUpdated', updatedMuseum)).to.be.true;
        expect(res.status.calledWith(200)).to.be.true;
        expect(res.json.calledWith(updatedMuseum)).to.be.true;
    });

    it('should update museum without changing museumPic_url if no file or bodyPicUrl', async () => {
        delete req.body.museumPic_url; // undefined
        const updatedMuseum = { id: '123', museum_name: 'Updated Museum' };
        sandbox.stub(museumService, 'updateMuseum').resolves(updatedMuseum);

        await museumController.updateMuseum(req, res);

        // museumPic_url should NOT be in updateData
        const updateArg = museumService.updateMuseum.getCall(0).args[1];
        expect(updateArg).to.not.have.property('museumPic_url');

        expect(req.io.emit.calledWith('museumUpdated', updatedMuseum)).to.be.true;
        expect(res.status.calledWith(200)).to.be.true;
        expect(res.json.calledWith(updatedMuseum)).to.be.true;
    });

    it('should return 404 if museum not found', async () => {
        sandbox.stub(museumService, 'updateMuseum').resolves(null);

        await museumController.updateMuseum(req, res);

        expect(res.status.calledWith(404)).to.be.true;
        expect(res.json.calledWith({ error: 'Museum not found' })).to.be.true;
    });

    it('should return 400 if error message includes "already exists"', async () => {
        const error = new Error('Name already exists');
        sandbox.stub(museumService, 'updateMuseum').rejects(error);

        await museumController.updateMuseum(req, res);

        expect(res.status.calledWith(400)).to.be.true;
        expect(res.json.calledWith({ error: error.message })).to.be.true;
    });

    it('should return 500 for other errors', async () => {
        const error = new Error('Database failure');
        sandbox.stub(museumService, 'updateMuseum').rejects(error);

        await museumController.updateMuseum(req, res);

        expect(res.status.calledWith(500)).to.be.true;
        expect(res.json.calledWith({ error: 'Internal server error' })).to.be.true;
    });

    it('should not fail if req.io is undefined', async () => {
        req.io = undefined;
        const updatedMuseum = { id: '123', museum_name: 'Updated Museum' };
        sandbox.stub(museumService, 'updateMuseum').resolves(updatedMuseum);

        await museumController.updateMuseum(req, res);

        expect(res.status.calledWith(200)).to.be.true;
        expect(res.json.calledWith(updatedMuseum)).to.be.true;
    });
});


describe('museumController.deleteMuseum', () => {
    let req, res, sandbox;

    beforeEach(() => {
        sandbox = sinon.createSandbox();

        req = {
            params: { id: '123' },
            io: { emit: sandbox.spy() }
        };

        res = {
            status: sandbox.stub().returnsThis(),
            json: sandbox.stub()
        };
    });

    afterEach(() => {
        sandbox.restore();
    });

    it('should delete museum and emit event if successful', async () => {
        sandbox.stub(museumService, 'deleteMuseum').resolves(true);

        await museumController.deleteMuseum(req, res);

        expect(museumService.deleteMuseum.calledWith('123')).to.be.true;
        expect(req.io.emit.calledWith('museumDeleted', '123')).to.be.true;
        expect(res.status.calledWith(200)).to.be.true;
        expect(res.json.calledWith({ message: 'Museum deleted' })).to.be.true;
    });

    it('should return 404 if museum to delete not found', async () => {
        sandbox.stub(museumService, 'deleteMuseum').resolves(false);

        await museumController.deleteMuseum(req, res);

        expect(res.status.calledWith(404)).to.be.true;
        expect(res.json.calledWith({ message: 'Museum not found' })).to.be.true;
    });

    it('should return 500 if service throws error', async () => {
        const error = new Error('Database error');
        sandbox.stub(museumService, 'deleteMuseum').rejects(error);

        await museumController.deleteMuseum(req, res);

        expect(res.status.calledWith(500)).to.be.true;
        expect(res.json.calledWith({
            message: 'Error deleting museum',
            error: 'Database error'
        })).to.be.true;
    });

    it('should not fail if req.io is undefined', async () => {
        req.io = undefined;
        sandbox.stub(museumService, 'deleteMuseum').resolves(true);

        await museumController.deleteMuseum(req, res);

        expect(res.status.calledWith(200)).to.be.true;
        expect(res.json.calledWith({ message: 'Museum deleted' })).to.be.true;
    });
});

