import { expect } from 'chai';
import sinon from 'sinon';
import esmock from 'esmock';

describe('Favorites Controller', () => {
    let req, res;
    let favoritesController;
    let favoritesServiceMock;

    before(async () => {
        favoritesServiceMock = {
            addFavoriteService: sinon.stub(),
            getFavoritesPaginatedService: sinon.stub(),
            validateFavoriteMiddleware: []
        };

        favoritesController = await esmock('../controllers/favoritesController.js', {
            '../services/favoritesService.js': favoritesServiceMock
        });
    });

    beforeEach(() => {
        req = {
            body: {
                user_id: 1,
                painting_id: 10
            },
            params: {},
            query: {}
        };

        res = {
            status: sinon.stub().returnsThis(),
            json: sinon.stub()
        };
    });

    afterEach(() => {
        sinon.reset();
    });

    describe('addFavorite', () => {
        it('should return 201 when a favorite is successfully added', async () => {
            const mockResult = {
                status: 201,
                success: true,
                message: 'Added to favorites',
                data: {}
            };

            favoritesServiceMock.addFavoriteService.resolves(mockResult);

            await favoritesController.addFavorite(req, res);

            expect(res.status.calledWith(201)).to.be.true;
            expect(res.json.calledWith(mockResult)).to.be.true;
        });

        it('should return 200 when favorite already exists', async () => {
            const mockResult = {
                status: 200,
                success: true,
                message: 'Already in favorites',
                data: {}
            };

            favoritesServiceMock.addFavoriteService.resolves(mockResult);

            await favoritesController.addFavorite(req, res);

            expect(res.status.calledWith(200)).to.be.true;
            expect(res.json.calledWith(mockResult)).to.be.true;
        });

        it('should return 404 when painting is not found', async () => {
            const error = {
                status: 404,
                message: 'Painting not found'
            };

            favoritesServiceMock.addFavoriteService.rejects(error);

            await favoritesController.addFavorite(req, res);

            expect(res.status.calledWith(404)).to.be.true;
            expect(res.json.calledWithMatch({
                success: false,
                error: 'Painting not found'
            })).to.be.true;
        });

        it('should return custom error with details', async () => {
            const error = {
                status: 400,
                message: 'Invalid input',
                details: { user_id: 'Must be a number' }
            };

            favoritesServiceMock.addFavoriteService.rejects(error);

            await favoritesController.addFavorite(req, res);

            expect(res.status.calledWith(400)).to.be.true;
            expect(res.json.calledWithMatch({
                success: false,
                error: 'Invalid input',
                details: { user_id: 'Must be a number' }
            })).to.be.true;
        });

        it('should return 500 on unknown error', async () => {
            const error = new Error('Something broke');

            favoritesServiceMock.addFavoriteService.rejects(error);

            await favoritesController.addFavorite(req, res);

            expect(res.status.calledWith(500)).to.be.true;
            expect(res.json.calledWithMatch({
                success: false,
                error: 'Something broke'
            })).to.be.true;
        });
    });

    describe('getFavoritesPaginated', () => {
        beforeEach(() => {
            req.params = { user_id: 1 };
            req.query = { page: '1', limit: '10' };
        });

        it('should return paginated favorites successfully', async () => {
            const mockFavorites = [{ id: 1, Painting: { id: 100 } }];
            const mockResult = {
                success: true,
                data: mockFavorites,
                meta: {
                    total: 1,
                    page: 1,
                    limit: 10,
                    totalPages: 1
                }
            };

            favoritesServiceMock.getFavoritesPaginatedService.resolves(mockResult);

            await favoritesController.getFavoritesPaginated(req, res);

            expect(favoritesServiceMock.getFavoritesPaginatedService.calledWith(1, req.query)).to.be.true;
            expect(res.json.calledWith(mockResult)).to.be.true;
        });

        it('should return 500 when service throws unexpected error', async () => {
            const error = new Error('Database error');

            favoritesServiceMock.getFavoritesPaginatedService.rejects(error);

            await favoritesController.getFavoritesPaginated(req, res);

            expect(res.status.calledWith(500)).to.be.true;
            expect(res.json.calledWithMatch({
                success: false,
                error: 'Database error'
            })).to.be.true;
        });

        it('should return custom status and message from service', async () => {
            const error = {
                status: 400,
                message: 'Invalid user_id',
                details: 'Bad input'
            };

            favoritesServiceMock.getFavoritesPaginatedService.rejects(error);

            await favoritesController.getFavoritesPaginated(req, res);

            expect(res.status.calledWith(400)).to.be.true;
            expect(res.json.calledWithMatch({
                success: false,
                error: 'Invalid user_id'
            })).to.be.true;
        });
    });
});

describe('Favorites Controller - getAllFavorites', () => {
    let req, res;
    let favoritesController;
    let favoritesServiceMock;

    before(async () => {
        favoritesServiceMock = {
            getAllFavoritesService: sinon.stub()
        };

        favoritesController = await esmock('../controllers/favoritesController.js', {
            '../services/favoritesService.js': favoritesServiceMock
        });
    });

    beforeEach(() => {
        req = {
            params: { user_id: 1 }
        };
        res = {
            status: sinon.stub().returnsThis(),
            json: sinon.stub()
        };
    });

    afterEach(() => {
        sinon.resetHistory();
    });

    it('should return 200 with favorites data for valid user_id', async () => {
        const mockData = [
            { id: 1, Painting: { id: 101 } },
            { id: 2, Painting: { id: 102 } }
        ];
        favoritesServiceMock.getAllFavoritesService.resolves({
            success: true,
            data: mockData
        });

        await favoritesController.getAllFavorites(req, res);

        expect(res.status.called).to.be.false; // Default status is 200
        expect(res.json.calledWith({
            success: true,
            data: mockData
        })).to.be.true;
    });

    it('should return 200 with empty array when user has no favorites', async () => {
        favoritesServiceMock.getAllFavoritesService.resolves({
            success: true,
            data: []
        });

        await favoritesController.getAllFavorites(req, res);

        expect(res.json.calledWith({
            success: true,
            data: []
        })).to.be.true;
    });

    it('should handle 500 error from service', async () => {
        const serviceError = {
            status: 500,
            message: 'Database connection failed'
        };
        favoritesServiceMock.getAllFavoritesService.rejects(serviceError);

        await favoritesController.getAllFavorites(req, res);

        expect(res.status.calledWith(500)).to.be.true;
        expect(res.json.calledWith({
            success: false,
            error: 'Database connection failed'
        })).to.be.true;
    });

    it('should handle missing user_id parameter', async () => {
        req.params = {};

        await favoritesController.getAllFavorites(req, res);

        expect(res.status.calledWith(400)).to.be.true;
        expect(res.json.calledWithMatch({
            success: false,
            error: 'User ID is required'
        })).to.be.true;
    });

    it('should handle invalid user_id format', async () => {
        req.params.user_id = 'invalid';

        await favoritesController.getAllFavorites(req, res);

        expect(res.status.calledWith(400)).to.be.true;
        expect(res.json.calledWithMatch({
            success: false,
            error: 'Invalid user ID format'
        })).to.be.true;
    });

    it('should handle unexpected errors with default 500 status', async () => {
        favoritesServiceMock.getAllFavoritesService.rejects(new Error('Unexpected error'));

        await favoritesController.getAllFavorites(req, res);

        expect(res.status.calledWith(500)).to.be.true;
        expect(res.json.calledWithMatch({
            success: false,
            error: 'Server error'
        })).to.be.true;
    });

    it('should handle custom error status from service', async () => {
        const serviceError = {
            status: 404,
            message: 'User not found'
        };
        favoritesServiceMock.getAllFavoritesService.rejects(serviceError);

        await favoritesController.getAllFavorites(req, res);

        expect(res.status.calledWith(404)).to.be.true;
        expect(res.json.calledWith({
            success: false,
            error: 'User not found'
        })).to.be.true;
    });

    it('should handle very large user_id values', async () => {
        req.params.user_id = Number.MAX_SAFE_INTEGER;
        const mockData = [{ id: 1, Painting: { id: 101 } }];
        favoritesServiceMock.getAllFavoritesService.resolves({
            success: true,
            data: mockData
        });

        await favoritesController.getAllFavorites(req, res);

        expect(favoritesServiceMock.getAllFavoritesService.calledWith(Number.MAX_SAFE_INTEGER)).to.be.true;
        expect(res.json.calledWithMatch({
            success: true,
            data: mockData
        })).to.be.true;
    });

    it('should handle string numeric user_id', async () => {
        req.params.user_id = '123';
        const mockData = [{ id: 1, Painting: { id: 101 } }];
        favoritesServiceMock.getAllFavoritesService.resolves({
            success: true,
            data: mockData
        });

        await favoritesController.getAllFavorites(req, res);

        expect(favoritesServiceMock.getAllFavoritesService.calledWith(123)).to.be.true;
        expect(res.json.calledWithMatch({
            success: true,
            data: mockData
        })).to.be.true;
    });

    it('should handle empty params object', async () => {
        req.params = {};

        await favoritesController.getAllFavorites(req, res);

        expect(res.status.calledWith(400)).to.be.true;
        expect(res.json.calledWithMatch({
            success: false,
            error: 'User ID is required'
        })).to.be.true;
    });
});

describe('Favorites Controller - removeFavorite', () => {
    let req, res;
    let favoritesController;
    let favoritesServiceMock;

    before(async () => {
        favoritesServiceMock = {
            removeFavoriteService: sinon.stub()
        };

        favoritesController = await esmock('../controllers/favoritesController.js', {
            '../services/favoritesService.js': favoritesServiceMock
        });
    });

    beforeEach(() => {
        req = {
            params: {
                userId: '123',
                paintingId: '456'
            }
        };
        res = {
            status: sinon.stub().returnsThis(),
            json: sinon.stub()
        };
    });

    afterEach(() => {
        sinon.resetHistory();
    });

    it('should return success response when favorite is removed', async () => {
        const mockResult = {
            success: true,
            message: 'Favorite removed',
            removedPaintingId: 456
        };
        favoritesServiceMock.removeFavoriteService.resolves(mockResult);

        await favoritesController.removeFavorite(req, res);

        expect(favoritesServiceMock.removeFavoriteService.calledWith({
            userId: '123',
            paintingId: '456'
        })).to.be.true;
        expect(res.json.calledWith(mockResult)).to.be.true;
    });

    it('should handle 404 when painting not found', async () => {
        const error = {
            status: 404,
            message: 'Painting not found'
        };
        favoritesServiceMock.removeFavoriteService.rejects(error);

        await favoritesController.removeFavorite(req, res);

        expect(res.status.calledWith(404)).to.be.true;
        expect(res.json.calledWith({
            success: false,
            error: 'Painting not found'
        })).to.be.true;
    });

    it('should handle 404 when favorite not found', async () => {
        const error = {
            status: 404,
            message: 'Favorite not found'
        };
        favoritesServiceMock.removeFavoriteService.rejects(error);

        await favoritesController.removeFavorite(req, res);

        expect(res.status.calledWith(404)).to.be.true;
        expect(res.json.calledWith({
            success: false,
            error: 'Favorite not found'
        })).to.be.true;
    });

    it('should handle 500 server errors', async () => {
        const error = new Error('Database failure');
        favoritesServiceMock.removeFavoriteService.rejects(error);

        await favoritesController.removeFavorite(req, res);

        expect(res.status.calledWith(500)).to.be.true;
        expect(res.json.calledWith({
            success: false,
            error: 'Server error'
        })).to.be.true;
    });

    it('should handle missing userId parameter', async () => {
        req.params = { paintingId: '456' };

        await favoritesController.removeFavorite(req, res);

        expect(res.status.calledWith(400)).to.be.true;
        expect(res.json.calledWithMatch({
            success: false,
            error: 'Both userId and paintingId are required'
        })).to.be.true;
    });

    it('should handle missing paintingId parameter', async () => {
        req.params = { userId: '123' };

        await favoritesController.removeFavorite(req, res);

        expect(res.status.calledWith(400)).to.be.true;
        expect(res.json.calledWithMatch({
            success: false,
            error: 'Both userId and paintingId are required'
        })).to.be.true;
    });

    it('should handle empty params object', async () => {
        req.params = {};

        await favoritesController.removeFavorite(req, res);

        expect(res.status.calledWith(400)).to.be.true;
        expect(res.json.calledWithMatch({
            success: false,
            error: 'Both userId and paintingId are required'
        })).to.be.true;
    });

    it('should handle numeric string parameters', async () => {
        req.params = {
            userId: '123',
            paintingId: '456'
        };
        const mockResult = {
            success: true,
            message: 'Favorite removed',
            removedPaintingId: 456
        };
        favoritesServiceMock.removeFavoriteService.resolves(mockResult);

        await favoritesController.removeFavorite(req, res);

        expect(favoritesServiceMock.removeFavoriteService.calledWith({
            userId: '123',
            paintingId: '456'
        })).to.be.true;
        expect(res.json.calledWith(mockResult)).to.be.true;
    });

    it('should handle very large ID values', async () => {
        req.params = {
            userId: '99999999999999999999',
            paintingId: '88888888888888888888'
        };
        const mockResult = {
            success: true,
            message: 'Favorite removed'
        };
        favoritesServiceMock.removeFavoriteService.resolves(mockResult);

        await favoritesController.removeFavorite(req, res);

        expect(favoritesServiceMock.removeFavoriteService.calledWith({
            userId: '99999999999999999999',
            paintingId: '88888888888888888888'
        })).to.be.true;
    });

    it('should handle non-numeric ID values', async () => {
        req.params = {
            userId: 'abc',
            paintingId: 'def'
        };

        await favoritesController.removeFavorite(req, res);

        expect(res.status.calledWith(400)).to.be.true;
        expect(res.json.calledWithMatch({
            success: false,
            error: 'Invalid ID format'
        })).to.be.true;
    });

    it('should handle missing params object completely', async () => {
        req.params = undefined;

        await favoritesController.removeFavorite(req, res);

        expect(res.status.calledWith(400)).to.be.true;
        expect(res.json.calledWithMatch({
            success: false,
            error: 'Both userId and paintingId are required'
        })).to.be.true;
    });
});