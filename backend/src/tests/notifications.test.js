import { expect } from 'chai';
import sinon from 'sinon';
import notificationService from '../services/notificationsService.js';
import * as notificationController from '../controllers/notificationsController.js';


describe('getNotifications Controller', () => {
    let req, res;

    const mockResult = {
        notifications: [{ id: 1, message: 'Test notification' }],
        total: 1,
        totalPages: 1,
    };

    beforeEach(() => {
        req = { query: {} };
        res = {
            json: sinon.spy(),
            status: sinon.stub().returnsThis(),
        };
        sinon.restore();
    });

    it('should return notifications with default query parameters', async () => {
        sinon.stub(notificationService, 'getNotificationsPaginated').resolves(mockResult);

        await notificationController.getNotifications(req, res);

        expect(notificationService.getNotificationsPaginated.calledWith({
            page: 1,
            limit: 10,
            search: ''
        })).to.be.true;

        expect(res.json.calledWith(mockResult)).to.be.true;
    });

    it('should handle custom query parameters correctly', async () => {
        req.query = { page: '2', limit: '5', search: 'alert' };
        sinon.stub(notificationService, 'getNotificationsPaginated').resolves(mockResult);

        await notificationController.getNotifications(req, res);

        expect(notificationService.getNotificationsPaginated.calledWith({
            page: 2,
            limit: 5,
            search: 'alert'
        })).to.be.true;

        expect(res.json.calledWith(mockResult)).to.be.true;
    });

    it('should use default values when optional parameters are missing', async () => {
        req.query = {};
        sinon.stub(notificationService, 'getNotificationsPaginated').resolves(mockResult);

        await notificationController.getNotifications(req, res);

        expect(notificationService.getNotificationsPaginated.calledWith({
            page: 1,
            limit: 10,
            search: ''
        })).to.be.true;

        expect(res.json.calledWith(mockResult)).to.be.true;
    });

    it('should return 500 status and error message when service throws', async () => {
        const error = new Error('DB failure');
        sinon.stub(notificationService, 'getNotificationsPaginated').rejects(error);
        sinon.stub(console, 'error');

        await notificationController.getNotifications(req, res);

        expect(res.status.calledWith(500)).to.be.true;
        expect(res.json.calledWith({ message: 'Failed to fetch notifications' })).to.be.true;

        console.error.restore();
    });

    it('should handle invalid page and limit parameter types gracefully', async () => {
        req.query = { page: 'invalid', limit: 'NaN', search: 'test' };
        const stub = sinon.stub(notificationService, 'getNotificationsPaginated').resolves(mockResult);

        await notificationController.getNotifications(req, res);

        expect(stub.calledWith({
            page: NaN,
            limit: NaN,
            search: 'test'
        })).to.be.true;

        expect(res.json.calledWith(mockResult)).to.be.true;
    });

    it('should handle empty results correctly', async () => {
        const emptyResult = { notifications: [], total: 0, totalPages: 0 };
        sinon.stub(notificationService, 'getNotificationsPaginated').resolves(emptyResult);

        await notificationController.getNotifications(req, res);

        expect(res.json.calledWith(emptyResult)).to.be.true;
    });

    it('should work when only some query params are provided', async () => {
        req.query = { page: '3', search: 'urgent' };
        sinon.stub(notificationService, 'getNotificationsPaginated').resolves(mockResult);

        await notificationController.getNotifications(req, res);

        expect(notificationService.getNotificationsPaginated.calledWith({
            page: 3,
            limit: 10,
            search: 'urgent'
        })).to.be.true;

        expect(res.json.calledWith(mockResult)).to.be.true;
    });
});




describe('createNotification Controller', () => {
    let req, res;
    const ADMIN_ID = 1;

    const notificationInstance = {
        id: 'notif-1',
        toJSON: () => ({
            sender_id: 'user-1',
            receiver_id: ADMIN_ID,
            name: 'John Doe',
            email: 'john@example.com',
            title: 'Hello',
            message: 'Test message',
        }),
    };

    beforeEach(() => {
        req = {
            body: {
                name: 'John Doe',
                email: 'john@example.com',
                title: 'Hello',
                message: 'Test message',
            },
            user: { id: 'user-1' },
            io: {
                to: sinon.stub().returnsThis(),
                emit: sinon.spy(),
            },
        };

        res = {
            status: sinon.stub().returnsThis(),
            json: sinon.spy(),
        };

        sinon.restore();
    });

    it('should create notification successfully with given title and user', async () => {
        sinon.stub(notificationService, 'createNotification').resolves(notificationInstance);

        await notificationController.createNotification(req, res);

        expect(notificationService.createNotification.calledWith({
            sender_id: 'user-1',
            receiver_id: ADMIN_ID,
            name: 'John Doe',
            email: 'john@example.com',
            title: 'Hello',
            message: 'Test message',
        })).to.be.true;

        expect(req.io.to.calledWith('admin-room')).to.be.true;
        expect(req.io.emit.calledWith('notificationCreated')).to.be.true;

        expect(res.status.calledWith(201)).to.be.true;
        expect(res.json.calledWith(notificationInstance)).to.be.true;
    });

    it('should fallback to default title if title not provided', async () => {
        req.body.title = undefined;
        sinon.stub(notificationService, 'createNotification').resolves(notificationInstance);

        await notificationController.createNotification(req, res);

        expect(notificationService.createNotification.calledWith(sinon.match({
            title: `Contact Form Message from ${req.body.name}`
        }))).to.be.true;

        expect(res.status.calledWith(201)).to.be.true;
    });

    it('should set sender_id to null if req.user is missing', async () => {
        delete req.user;
        sinon.stub(notificationService, 'createNotification').resolves(notificationInstance);

        await notificationController.createNotification(req, res);

        expect(notificationService.createNotification.calledWith(sinon.match({
            sender_id: null
        }))).to.be.true;

        expect(res.status.calledWith(201)).to.be.true;
    });

    it('should not emit socket event if req.io is missing', async () => {
        delete req.io;
        sinon.stub(notificationService, 'createNotification').resolves(notificationInstance);

        await notificationController.createNotification(req, res);

        // socket methods should not be called
        expect(res.status.calledWith(201)).to.be.true;
        expect(res.json.calledWith(notificationInstance)).to.be.true;
    });

    it('should return 500 status and error message when service throws', async () => {
        const error = new Error('DB failure');
        sinon.stub(notificationService, 'createNotification').rejects(error);
        sinon.stub(console, 'error');

        await notificationController.createNotification(req, res);

        expect(res.status.calledWith(500)).to.be.true;
        expect(res.json.calledWith({ message: 'Failed to create notification' })).to.be.true;

        console.error.restore();
    });
});


describe('markAsRead Controller', () => {
    let req, res;

    beforeEach(() => {
        req = {
            params: { notificationId: 'notif-123' },
            io: {
                emit: sinon.spy(),
            },
        };

        res = {
            json: sinon.spy(),
            status: sinon.stub().returnsThis(),
        };

        sinon.restore();
    });

    it('should mark notification as read and emit socket event', async () => {
        sinon.stub(notificationService, 'markNotificationAsRead').resolves();

        await notificationController.markAsRead(req, res);

        expect(notificationService.markNotificationAsRead.calledWith('notif-123')).to.be.true;
        expect(req.io.emit.calledWith('notificationRead', { notification_id: 'notif-123' })).to.be.true;
        expect(res.json.calledWith({ message: 'Notification marked as read' })).to.be.true;
    });

    it('should mark notification as read and NOT emit socket event if req.io missing', async () => {
        delete req.io;
        sinon.stub(notificationService, 'markNotificationAsRead').resolves();

        await notificationController.markAsRead(req, res);

        expect(notificationService.markNotificationAsRead.calledWith('notif-123')).to.be.true;
        expect(res.json.calledWith({ message: 'Notification marked as read' })).to.be.true;
    });

    it('should return 500 and error message if service throws', async () => {
        const error = new Error('DB error');
        sinon.stub(notificationService, 'markNotificationAsRead').rejects(error);
        sinon.stub(console, 'error');

        await notificationController.markAsRead(req, res);

        expect(res.status.calledWith(500)).to.be.true;
        expect(res.json.calledWith({ message: 'Failed to update notification' })).to.be.true;

        console.error.restore();
    });
});


describe('replyToNotification Controller', () => {
    let req, res;

    beforeEach(() => {
        req = {
            params: { notificationId: 'notif-123' },
            body: { reply: 'This is a reply' },
            io: {
                emit: sinon.spy(),
            },
        };

        res = {
            json: sinon.spy(),
            status: sinon.stub().returnsThis(),
        };

        sinon.restore();
    });

    it('should save reply and emit socket event', async () => {
        sinon.stub(notificationService, 'replyToNotification').resolves();

        await notificationController.replyToNotification(req, res);

        expect(notificationService.replyToNotification.calledWith('notif-123', 'This is a reply')).to.be.true;
        expect(req.io.emit.calledWith('notificationReplied', {
            notificationId: 'notif-123',
            reply: 'This is a reply',
        })).to.be.true;
        expect(res.json.calledWith({ message: 'Reply saved successfully' })).to.be.true;
    });

    it('should save reply and NOT emit socket event if req.io missing', async () => {
        delete req.io;
        sinon.stub(notificationService, 'replyToNotification').resolves();

        await notificationController.replyToNotification(req, res);

        expect(notificationService.replyToNotification.calledWith('notif-123', 'This is a reply')).to.be.true;
        expect(res.json.calledWith({ message: 'Reply saved successfully' })).to.be.true;
    });

    it('should return 500 status and error message when service throws', async () => {
        const error = new Error('DB failure');
        sinon.stub(notificationService, 'replyToNotification').rejects(error);
        sinon.stub(console, 'error');

        await notificationController.replyToNotification(req, res);

        expect(res.status.calledWith(500)).to.be.true;
        expect(res.json.calledWith({ message: 'Failed to reply to notification' })).to.be.true;

        console.error.restore();
    });
});


describe('deleteNotification Controller', () => {
    let req, res;

    beforeEach(() => {
        req = {
            params: { notificationId: 'notif-123' },
        };

        res = {
            json: sinon.spy(),
            status: sinon.stub().returnsThis(),
        };

        sinon.restore();
    });

    it('should delete notification successfully', async () => {
        sinon.stub(notificationService, 'deleteNotification').resolves();

        await notificationController.deleteNotification(req, res);

        expect(notificationService.deleteNotification.calledWith('notif-123')).to.be.true;
        expect(res.json.calledWith({ message: 'Notification deleted successfully' })).to.be.true;
    });

    it('should return 404 if notification not found', async () => {
        const error = new Error('Notification not found');
        sinon.stub(notificationService, 'deleteNotification').rejects(error);

        await notificationController.deleteNotification(req, res);

        expect(res.status.calledWith(404)).to.be.true;
        expect(res.json.calledWith({ message: 'Notification not found' })).to.be.true;
    });

    it('should return 500 for other errors with message', async () => {
        const error = new Error('DB error');
        sinon.stub(notificationService, 'deleteNotification').rejects(error);
        sinon.stub(console, 'error');

        await notificationController.deleteNotification(req, res);

        expect(res.status.calledWith(500)).to.be.true;
        expect(res.json.calledWith({ message: 'DB error' })).to.be.true;

        console.error.restore();
    });

    it('should return 500 with default message if error has no message', async () => {
        const error = new Error();
        error.message = ''; 
        sinon.stub(notificationService, 'deleteNotification').rejects(error);
        sinon.stub(console, 'error');

        await notificationController.deleteNotification(req, res);

        expect(res.status.calledWith(500)).to.be.true;
        expect(res.json.calledWith({ message: 'Failed to delete notification' })).to.be.true;

        console.error.restore();
    });
});



