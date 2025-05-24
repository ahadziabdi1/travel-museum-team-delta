import { expect } from 'chai';
import sinon from 'sinon';
import notificationService from '../services/notificationsService.js';
import * as notificationController from '../controllers/notificationsController.js';

before(() => {
    sinon.stub(console, 'error');
});

after(() => {
    console.error.restore();
});

describe('notificationController.getNotifications', () => {
    let req, res, sandbox;

    beforeEach(() => {
        sandbox = sinon.createSandbox();
        req = { query: {} };
        res = { status: sandbox.stub().returnsThis(), json: sandbox.stub() };
    });

    afterEach(() => sandbox.restore());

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
        sandbox.stub(notificationService, 'getNotificationsPaginated').rejects(new Error('DB error'));

        await notificationController.getNotifications(req, res);

        expect(res.status.calledWith(500)).to.be.true;
        expect(res.json.calledWith({ message: "Failed to fetch notifications" })).to.be.true;
    });
});

describe('notificationController.createNotification', () => {
    let req, res, sandbox;

    beforeEach(() => {
        sandbox = sinon.createSandbox();
        req = {
            body: {
                name: 'John Doe',
                email: 'john@example.com',
                title: 'Hello',
                message: 'Test message'
            },
            user: { id: 42 },
            io: { to: sandbox.stub().returns({ emit: sandbox.spy() }) }
        };
        res = { status: sandbox.stub().returnsThis(), json: sandbox.stub() };
    });

    afterEach(() => sandbox.restore());

    it('should create notification and emit socket event', async () => {
        const fakeNotification = {
            id: 1,
            toJSON: () => ({ id: 1, title: req.body.title, message: req.body.message })
        };
        sandbox.stub(notificationService, 'createNotification').resolves(fakeNotification);

        await notificationController.createNotification(req, res);

        expect(notificationService.createNotification.calledOnce).to.be.true;
        expect(req.io.to().emit.calledWith('notificationCreated', sinon.match({ notification_id: 1 }))).to.be.true;
        expect(res.status.calledWith(201)).to.be.true;
        expect(res.json.calledWith(fakeNotification)).to.be.true;
    });

    it('should use default title if title is missing', async () => {
        req.body.title = undefined;
        const fakeNotification = {
            id: 2,
            toJSON: () => ({ id: 2, title: `Contact Form Message from ${req.body.name}`, message: req.body.message })
        };
        sandbox.stub(notificationService, 'createNotification').resolves(fakeNotification);

        await notificationController.createNotification(req, res);

        expect(notificationService.createNotification.calledOnce).to.be.true;
        expect(res.status.calledWith(201)).to.be.true;
        expect(res.json.calledWith(fakeNotification)).to.be.true;
    });

    it('should handle missing user object gracefully', async () => {
        delete req.user;
        const fakeNotification = {
            id: 3,
            toJSON: () => ({ id: 3, title: 'Hello', message: req.body.message })
        };
        sandbox.stub(notificationService, 'createNotification').resolves(fakeNotification);

        await notificationController.createNotification(req, res);

        expect(notificationService.createNotification.calledOnce).to.be.true;
        expect(res.status.calledWith(201)).to.be.true;
        expect(res.json.calledWith(fakeNotification)).to.be.true;
    });

    it('should handle missing req.io gracefully', async () => {
        delete req.io;
        const fakeNotification = {
            id: 4,
            toJSON: () => ({ id: 4, title: 'Hello', message: req.body.message })
        };
        sandbox.stub(notificationService, 'createNotification').resolves(fakeNotification);

        await notificationController.createNotification(req, res);

        expect(res.status.calledWith(201)).to.be.true;
        expect(res.json.calledWith(fakeNotification)).to.be.true;
    });

    it('should return 500 if service throws', async () => {
        sandbox.stub(notificationService, 'createNotification').rejects(new Error('DB error'));

        await notificationController.createNotification(req, res);

        expect(res.status.calledWith(500)).to.be.true;
        expect(res.json.calledWith({ message: 'Failed to create notification' })).to.be.true;
    });
});

describe('notificationController.markAsRead', () => {
    let req, res, sandbox;

    beforeEach(() => {
        sandbox = sinon.createSandbox();
        req = { params: { notificationId: '123' }, io: { emit: sandbox.spy() } };
        res = { status: sandbox.stub().returnsThis(), json: sandbox.stub() };
    });

    afterEach(() => sandbox.restore());

    it('should mark notification as read and emit socket event', async () => {
        sandbox.stub(notificationService, 'markNotificationAsRead').resolves();

        await notificationController.markAsRead(req, res);

        expect(req.io.emit.calledWith('notificationRead', { notification_id: '123' })).to.be.true;
        expect(res.json.calledWith({ message: 'Notification marked as read' })).to.be.true;
    });

    it('should handle missing req.io gracefully', async () => {
        req.io = undefined;
        sandbox.stub(notificationService, 'markNotificationAsRead').resolves();

        await notificationController.markAsRead(req, res);

        expect(res.json.calledWith({ message: 'Notification marked as read' })).to.be.true;
    });

    it('should return 500 if service throws', async () => {
        sandbox.stub(notificationService, 'markNotificationAsRead').rejects(new Error('Something went wrong'));

        await notificationController.markAsRead(req, res);

        expect(res.status.calledWith(500)).to.be.true;
        expect(res.json.calledWith({ message: 'Failed to update notification' })).to.be.true;
    });
});

describe('notificationController.replyToNotification', () => {
    let req, res, sandbox;

    beforeEach(() => {
        sandbox = sinon.createSandbox();
        req = {
            params: { notificationId: '123' },
            body: { reply: 'Thanks for reaching out.' },
            io: { emit: sandbox.spy() }
        };
        res = { status: sandbox.stub().returnsThis(), json: sandbox.stub() };
        sandbox.stub(notificationService, 'replyToNotification').resolves();
    });

    afterEach(() => sandbox.restore());

    it('should reply to notification and emit socket event', async () => {
        await notificationController.replyToNotification(req, res);

        expect(notificationService.replyToNotification.calledWith('123', 'Thanks for reaching out.')).to.be.true;
        expect(req.io.emit.calledWith('notificationReplied', {
            notificationId: '123',
            reply: 'Thanks for reaching out.'
        })).to.be.true;
        expect(res.json.calledWith({ message: 'Reply saved successfully' })).to.be.true;
    });

    it('should handle missing req.io gracefully', async () => {
        req.io = undefined;

        await notificationController.replyToNotification(req, res);

        expect(notificationService.replyToNotification.calledOnce).to.be.true;
        expect(res.json.calledWith({ message: 'Reply saved successfully' })).to.be.true;
    });

    it('should return 500 if service throws', async () => {
        notificationService.replyToNotification.rejects(new Error('DB failure'));

        await notificationController.replyToNotification(req, res);

        expect(res.status.calledWith(500)).to.be.true;
        expect(res.json.calledWith({ message: 'Failed to reply to notification' })).to.be.true;
    });
});

describe('notificationController.deleteNotification', () => {
    let req, res, sandbox;

    beforeEach(() => {
        sandbox = sinon.createSandbox();
        req = { params: { notificationId: '123' } };
        res = { status: sandbox.stub().returnsThis(), json: sandbox.stub() };
    });

    afterEach(() => sandbox.restore());

    it('should delete notification successfully', async () => {
        sandbox.stub(notificationService, 'deleteNotification').resolves();

        await notificationController.deleteNotification(req, res);

        expect(notificationService.deleteNotification.calledWith('123')).to.be.true;
        expect(res.json.calledWith({ message: 'Notification deleted successfully' })).to.be.true;
    });

    it('should return 404 if notification not found', async () => {
        const error = new Error('Notification not found');
        sandbox.stub(notificationService, 'deleteNotification').rejects(error);

        await notificationController.deleteNotification(req, res);

        expect(res.status.calledWith(404)).to.be.true;
        expect(res.json.calledWith({ message: 'Notification not found' })).to.be.true;
    });

    it('should return 500 for other errors', async () => {
        const error = new Error('DB failure');
        sandbox.stub(notificationService, 'deleteNotification').rejects(error);

        await notificationController.deleteNotification(req, res);

        expect(res.status.calledWith(500)).to.be.true;
        expect(res.json.calledWith({ message: 'DB failure' })).to.be.true;
    });
});
