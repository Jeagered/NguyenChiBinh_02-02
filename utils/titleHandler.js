module.exports = {
    ConvertTitleToSlug: function (title) {
        // Convert to lowercase
        let result = title.toLowerCase();
        // Replace Vietnamese characters with non-accented versions
        result = result.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
        // Replace spaces and special characters with hyphens
        result = result.replace(/[^a-z0-9]+/g, '-');
        // Remove leading and trailing hyphens
        result = result.replace(/^-+|-+$/g, '');
        // Replace multiple hyphens with single hyphen
        result = result.replace(/-+/g, '-');
        return result;
    }
}
