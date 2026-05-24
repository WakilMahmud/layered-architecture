const { HttpStatus, Messages } = require("../constants");

class ApiResponse {

    static success(res, statusCode = HttpStatus.OK, message = Messages.SUCCESS, data = null, meta = null) {
        const response = {
            success: true,
            message,
            ...(data !== null && { data }),
            ...(meta !== null && { ...meta })
        }

        return res.statusCode(statusCode).json(response)
    }

    /**
     * Send a successful response with data
     * @param {Object} res - Express response object
     * @param {*} data - Response data
     * @param {String} message - Response message
     * @param {Object} meta - Additional metadata
     */
    static ok(res, data = null, message = Messages.SUCCESS, meta = null) {
        return this.success(res, HttpStatus.OK, message, data, meta);
    }

    /**
     * Send a created response (201)
     * @param {Object} res - Express response object
     * @param {*} data - Created resource data
     * @param {String} message - Response message
     */
    static created(res, data = null, message = Messages.CREATED) {
        return this.success(res, HttpStatus.CREATED, message, data);
    }

    /**
     * Send a no content response (204)
     * @param {Object} res - Express response object
     */
    static noContent(res) {
        return res.status(HttpStatus.NO_CONTENT).send();
    }

    /**
     * Send a multi-status response (207)
     * @param {Object} res - Express response object
     * @param {*} data - Response data
     * @param {String} message - Response message
     */
    static multiStatus(res, data = null, message = 'Multi-status operation completed') {
        return this.success(res, HttpStatus.MULTI_STATUS, message, data);
    }

    /**
     * Send response with pagination info
     * @param {Object} res - Express response object
     * @param {Array} data - Response data array
     * @param {Number} page - Current page
     * @param {Number} limit - Items per page
     * @param {Number} total - Total items count
     * @param {String} message - Response message
     */
    static paginated(res, data, page, limit, total, message = Messages.SUCCESS) {
        const meta = {
            count: data.length,
            page: parseInt(page),
            limit: parseInt(limit),
            total,
            totalPages: Math.ceil(total / limit)
        };

        return this.success(res, HttpStatus.OK, message, data, meta);
    }

    /**
     * Send an error response
     * @param {Object} res - Express response object
     * @param {String} message - Error message
     * @param {Number} statusCode - HTTP status code
     * @param {*} errors - Additional error details
     */
    static error(res, message = Messages.ERROR.INTERNAL_SERVER_ERROR, statusCode = HttpStatus.INTERNAL_SERVER_ERROR, errors = null) {
        const response = {
            success: false,
            message,
            ...(errors !== null && { errors })
        };

        return res.status(statusCode).json(response);
    }

    /**
     * Send a bad request error (400)
     * @param {Object} res - Express response object
     * @param {String} message - Error message
     * @param {*} errors - Validation errors
     */
    static badRequest(res, message = Messages.ERROR.BAD_REQUEST, errors = null) {
        return this.error(res, message, HttpStatus.BAD_REQUEST, errors);
    }

    /**
     * Send a not found error (404)
     * @param {Object} res - Express response object
     * @param {String} message - Error message
     */
    static notFound(res, message = Messages.ERROR.NOT_FOUND) {
        return this.error(res, message, HttpStatus.NOT_FOUND);
    }

    /**
     * Send an unauthorized error (401)
     * @param {Object} res - Express response object
     * @param {String} message - Error message
     */
    static unauthorized(res, message = Messages.ERROR.UNAUTHORIZED) {
        return this.error(res, message, HttpStatus.UNAUTHORIZED);
    }
}

module.exports = ApiResponse;
