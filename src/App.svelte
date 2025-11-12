<script lang="ts">
    import { onMount } from "svelte";

    // Reactive variable for the page HTML
    let pageHTML: string = "Loading...";

    onMount(async () => {
        const [tab] = await browser.tabs.query({
            active: true,
            currentWindow: true,
        });
        const response = await browser.tabs.sendMessage(tab.id, {
            type: "GET_EMAIL_BODY",
        });

        pageHTML = response.body;
        console.log(response.body);
    });
</script>

<h2>Page HTML:</h2>
<textarea rows="20" cols="80">{pageHTML}</textarea>
