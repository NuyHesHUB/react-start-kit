import React from 'react';

function lazyRoute<T extends { default: React.ComponentType<any> }>(
	importer: () => Promise<T>
) {
	return async () => {
		const { default: Component } = await importer();
		return { Component };
	};
};

export { lazyRoute };