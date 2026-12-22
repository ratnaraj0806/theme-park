const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const CopyWebpackPlugin = require('copy-webpack-plugin');

module.exports = {
    mode: 'development',
    entry: {
        main: './src/js/main.js',
        login: './src/js/login_page.js',
        signup: './src/js/signup_page.js',
        profile: './src/js/profile_page.js',
        booking: './src/js/booking_page.js',
        admin: './src/js/admin_page.js',
        admin_login: './src/js/admin_login.js',
    },
    output: {
        filename: '[name].bundle.js',
        path: path.resolve(__dirname, 'dist'),
        clean: true,
    },
    module: {
        rules: [
            {
                test: /\.css$/i,
                use: ['style-loader', 'css-loader'],
            },
            {
                test: /\.(png|svg|jpg|jpeg|gif)$/i,
                type: 'asset/resource',
            },
        ],
    },
    plugins: [
        new HtmlWebpackPlugin({
            filename: 'index.html',
            template: './src/index.html',
            chunks: ['main'],
        }),
        new HtmlWebpackPlugin({
            filename: 'login.html',
            template: './src/login.html',
            chunks: ['main', 'login'],
        }),
        new HtmlWebpackPlugin({
            filename: 'signup.html',
            template: './src/signup.html',
            chunks: ['main', 'signup'],
        }),
        new HtmlWebpackPlugin({
            filename: 'booking.html',
            template: './src/booking.html',
            chunks: ['main', 'booking'],
        }),
        new HtmlWebpackPlugin({
            filename: 'profile.html',
            template: './src/profile.html',
            chunks: ['main', 'profile'],
        }),
        new HtmlWebpackPlugin({
            filename: 'admin.html',
            template: './src/admin.html',
            chunks: ['main', 'admin'],
        }),
        new HtmlWebpackPlugin({
            filename: 'admin_login.html',
            template: './src/admin_login.html',
            chunks: ['main', 'admin_login'],
        }),
        new HtmlWebpackPlugin({
            filename: 'about_contact.html',
            template: './src/about_contact.html',
            chunks: ['main'],
        }),
        new HtmlWebpackPlugin({
            filename: 'rides.html',
            template: './src/rides.html',
            chunks: ['main'],
        }),
        new CopyWebpackPlugin({
            patterns: [
                { from: 'assets', to: 'assets' },
            ],
        }),
    ],
    devServer: {
        static: './dist',
        hot: true,
    },
};
