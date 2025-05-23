import { expect } from 'chai';
import sinon from 'sinon';
import notificationService from '../services/notificationsService.js';
import * as notificationController from '../controllers/notificationsController.js';

describe('notificationController.getNotifications', () => {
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

    it('should return notifications with default params', async () => {
        const fakeResult = { data: [], total: 0 };
        sandbox.stub(notificationService, 'getNotificationsPaginated').resolves(fakeResult);

        await notificationController.getNotifications(req, res);

        expect(notificationService.getNotificationsPaginated.calledOnceWithExactly({
            page: 1,
            limit: 10,
            search: ''
        })).to.be.true;

        expect(res.json.calledWith(fakeResult)).to.be.true;
    });

    it('should parse and pass query params correctly', async () => {
        req.query = { page: '3', limit: '5', search: 'urgent' };
        const fakeResult = { data: ['notif1'], total: 1 };
        sandbox.stub(notificationService, 'getNotificationsPaginated').resolves(fakeResult);

        await notificationController.getNotifications(req, res);

        expect(notificationService.getNotificationsPaginated.calledOnceWithExactly({
            page: 3,
            limit: 5,
            search: 'urgent'
        })).to.be.true;

        expect(res.json.calledWith(fakeResult)).to.be.true;
    });

    it('should return 500 and message if service throws', async () => {
        const error = new Error('DB error');
        sandbox.stub(notificationService, 'getNotificationsPaginated').rejects(error);

        await notificationController.getNotifications(req, res);

        expect(res.status.calledWith(500)).to.be.true;
        expect(res.json.calledWith({ message: "Failed to fetch notifications" })).to.be.true;
    });
});
