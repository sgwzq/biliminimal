import project from './package.json' with { type: 'json' }
import { readFileSync } from 'node:fs'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import monkey, { cdn } from 'vite-plugin-monkey'
import tailwindcss from '@tailwindcss/vite'
import tailwindShadowDOM from 'vite-plugin-tailwind-shadowdom'

const releaseRepo = process.env.CLEANER_RELEASE_REPO ?? new URL(project.homepage).pathname.slice(1)
if (!/^[\w.-]+\/[\w.-]+$/.test(releaseRepo)) {
    throw new Error('CLEANER_RELEASE_REPO must be a GitHub owner/repository')
}
const updateUrlBase = `https://github.com/${releaseRepo}/releases/latest/download/${project.name}`
const icon = readFileSync(new URL('./images/minimal-tv-icon.png', import.meta.url))

// https://vitejs.dev/config/
export default defineConfig({
    plugins: [
        tailwindcss(),
        tailwindShadowDOM(),
        vue(),
        monkey({
            entry: 'src/main.ts',
            userscript: {
                name: 'BiliMinimal',
                namespace: project.homepage,
                version: project.version,
                description:
                    '净化 B站/哔哩哔哩 页面，支持「精简功能、播放器净化、' +
                    '过滤视频、过滤评论、全站黑白名单」，' +
                    '提供 300+ 功能，定制自己的 B 站',
                author: project.author,
                homepage: project.homepage,
                supportURL: project.homepage + '/issues',
                license: 'MIT',
                match: ['*://*.bilibili.com/*'],
                exclude: [
                    '*://message.bilibili.com/pages/nav/header_sync',
                    '*://message.bilibili.com/pages/nav/index_new_pc_sync',
                    '*://data.bilibili.com/*',
                    '*://cm.bilibili.com/*',
                    '*://shop.bilibili.com/*',
                    '*://link.bilibili.com/*',
                    '*://passport.bilibili.com/*',
                    '*://api.bilibili.com/*',
                    '*://api.*.bilibili.com/*',
                    '*://*.chat.bilibili.com/*',
                    '*://member.bilibili.com/*',
                    '*://www.bilibili.com/tensou/*',
                    '*://www.bilibili.com/correspond/*',
                    '*://live.bilibili.com/p/html/*',
                    '*://live.bilibili.com/live-room-play-game-together',
                    '*://www.bilibili.com/blackboard/comment-detail.html*',
                    '*://www.bilibili.com/blackboard/newplayer.html*',
                    '*://www.bilibili.com/appeal/*',
                    '*://www.bilibili.com/toy/*',
                    '*://www.bilibili.com/btoy/*',
                ],
                icon: `data:image/png;base64,${icon.toString('base64')}`,
                'run-at': 'document-start',
                downloadURL: updateUrlBase + '.user.js',
                updateURL: updateUrlBase + '.meta.js',
            },
            build: {
                metaFileName: true,
                externalGlobals: {
                    vue: cdn.npmmirror('Vue', 'dist/vue.global.prod.js'),
                },
            },
        }),
    ],
    resolve: {
        alias: {
            '@': fileURLToPath(new URL('.', import.meta.url)),
            '@src': fileURLToPath(new URL('./src', import.meta.url)),
            '@images': fileURLToPath(new URL('./images', import.meta.url)),
        },
    },
    css: {
        postcss: './postcss.config.js',
    },
})

// vi: set shiftwidth=4 tabstop=4 expandtab:
