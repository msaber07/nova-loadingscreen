local currentVersion = GetResourceMetadata(GetCurrentResourceName(), 'version', 0)
local githubRepo = "msaber07/nova-loadingscreen"

AddEventHandler('playerConnecting', function(name, setKickReason, deferrals)
    local playerCount = #GetPlayers()
    local maxClients = GetConvarInt('sv_maxclients', 48)
    
    deferrals.handover({
        playerCount = playerCount,
        maxClients = maxClients
    })
end)

Citizen.CreateThread(function()
    -- GitHub üzerindeki sürüm dosyasını sorgula
    PerformHttpRequest("https://raw.githubusercontent.com/" .. githubRepo .. "/main/version.json", function(statusCode, responseText, headers)
        if statusCode == 200 and responseText then
            local data = json.decode(responseText)
            if data and data.version then
                if data.version ~= currentVersion then
                    print(("^3An update is available for %s (current version: %s)^7"):format(GetCurrentResourceName(), currentVersion))
                    print(("^5https://github.com/%s/releases/tag/v%s^7"):format(githubRepo, data.version))
                end
            end
        end
    end, "GET", "", "")
end)
