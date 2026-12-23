const maximumMatches = 10;

export function artisanAutocomplete() {
    return {
        matches: [],
        selected: -1,

        closeSuggestions() {
            this.matches = [];
            this.selected = -1;
        },

        suggest(value, catalog) {
            this.closeSuggestions();
            if (value.length < 2 || /\s/.test(value)) return;

            const query = value.toLowerCase();
            for (const command of catalog) {
                if (!command.name.toLowerCase().includes(query)) continue;
                this.matches.push(command);
                if (this.matches.length === maximumMatches) break;
            }
        },

        choose(command) {
            this.commands.artisan = command.name;
            this.closeSuggestions();
            this.$refs.commandInput.focus();
        },

        navigate(event) {
            const count = this.matches.length;
            if (!count || event.isComposing) return;

            if (event.key === 'Escape') {
                event.preventDefault();
                event.stopPropagation();
                this.closeSuggestions();
            } else if (event.key === 'Enter' && this.selected >= 0) {
                event.preventDefault();
                this.choose(this.matches[this.selected]);
            } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
                event.preventDefault();
                const down = event.key === 'ArrowDown';
                const start = this.selected < 0 && !down ? 0 : this.selected;
                this.selected = (start + (down ? 1 : -1) + count) % count;
                this.$refs.options.querySelectorAll('[role="option"]')[this.selected]?.scrollIntoView({ block: 'nearest' });
            }
        },
    };
}
