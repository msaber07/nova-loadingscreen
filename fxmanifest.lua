fx_version 'cerulean'
game 'gta5'
lua54 'yes'

name 'nova-loadingscreen'
author 'Nova'
description 'Nova minimal loading screen'
version '1.0.0'

loadscreen 'ui/index.html'
loadscreen_cursor 'yes'

server_script 'server.lua'

files {
    'ui/index.html',
    'ui/style.css',
    'ui/config.js',
    'ui/script.js',
    'ui/images/*.png',
    'ui/images/*.jpg',
    'ui/images/*.jpeg',
    'ui/images/*.webp',
    'ui/music/*.mp3',
    'ui/music/*.ogg',
    'ui/video/*.mp4',
    'ui/video/*.webm',
}
