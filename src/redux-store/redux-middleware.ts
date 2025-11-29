/* eslint-disable @typescript-eslint/no-explicit-any */

import thunk from 'redux-thunk';
import { createLogger } from 'redux-logger';
import { type Middleware } from '@reduxjs/toolkit';

/**
 * Creates a redux logger middleware.
 *
 * @param {boolean} [enable] whether logger is enabled
 *
 * @returns {Middleware} redux logger middleware
 */
export function configureLogger() {
	return createLogger({
		duration: true,
		timestamp: true,
		diff: true,
		collapsed: (_getState: any, _action: any, logEntry: any) =>
			!logEntry.error,
	});
}

/**
 * Creates the middleware array.
 *
 * @param {boolean} debug whether app is in debug mode
 *
 * @returns {MiddlewareArray<Middleware>} middleware array
 */
export function configureMiddleware(debug = false): Middleware<any, any, any>[] {
	const middleware = [thunk] as any;

	if (debug) middleware.push(configureLogger());

	return middleware;
}
