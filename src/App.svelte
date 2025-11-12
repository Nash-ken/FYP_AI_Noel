<script lang="ts">
    import { onMount } from "svelte";
    let pageHTML = "Loading...";

    onMount(async () => {
        const browserAPI = globalThis.browser || globalThis.chrome;
        const [tab] = await browserAPI.tabs.query({
            active: true,
            currentWindow: true,
        });

        // Send message to content script to get page HTML
        const response = await browserAPI.tabs.sendMessage(tab.id, {
            type: "GET_PAGE_HTML",
        });
        pageHTML = response.html;
    });
</script>

<h2>Page HTML:</h2>
<textarea rows="20" cols="80">{pageHTML}</textarea>
