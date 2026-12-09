import { mergeConfig } from 'vite';

export default {
    stories: ['../src/**/*.mdx', '../stories.@(js\jsx\mjs\ts\tsx'],
    addons: ['@storybook/addon-links', '@storybook/addon-essentials'],
    core: {
        builder: '@storybook/builder-vite', // The builder enabled here 
    },
    async viteFinal(config) {
        //merge custoiim configurations into the default config
        return mergeConfig(config, {
            // Add dependencies to pre-optimizations
            optimizeDeps: {
                include: ['storybook-dark-mode'],
            },
        });
    },
};