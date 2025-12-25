// LibreSprite Export Layers Script
// Exports each layer as a separate trimmed PNG file

var sprite = app.activeSprite;

if (!sprite) {
    app.createDialog('Error').addLabel('No active sprite. Please open a file first.');
} else {
    var filename = sprite.filename;
    if (!filename || filename === '') {
        app.createDialog('Error').addLabel('Please save the file first before exporting layers.');
    } else {
        // Extract directory and base name
        var lastSlash = Math.max(filename.lastIndexOf('/'), filename.lastIndexOf('\\'));
        var directory = lastSlash >= 0 ? filename.substring(0, lastSlash + 1) : '';
        var baseNameWithExt = lastSlash >= 0 ? filename.substring(lastSlash + 1) : filename;
        var lastDot = baseNameWithExt.lastIndexOf('.');
        var baseName = lastDot > 0 ? baseNameWithExt.substring(0, lastDot) : baseNameWithExt;

        var layerCount = sprite.layerCount;
        if (layerCount === 0) {
            app.createDialog('Error').addLabel('No layers found in the sprite.');
        } else {
            // Store original visibility state
            var originalVisibility = [];
            for (var i = 0; i < layerCount; i++) {
                var layer = sprite.layer(i);
                if (layer && layer.isImage) {
                    originalVisibility.push({
                        index: i,
                        visible: layer.isVisible,
                        name: layer.name
                    });
                }
            }

            // Process each layer
            var exportedCount = 0;
            for (var i = 0; i < originalVisibility.length; i++) {
                var layerInfo = originalVisibility[i];
                var layer = sprite.layer(layerInfo.index);

                if (!layer || !layer.isImage) {
                    continue;
                }

                // Hide all layers
                for (var j = 0; j < layerCount; j++) {
                    var l = sprite.layer(j);
                    if (l) {
                        l.isVisible = false;
                    }
                }

                // Show only current layer
                layer.isVisible = true;

                // Commit changes
                sprite.commit();

                // Trim the sprite
                app.command.AutocropSprite();

                // Generate output filename - sanitize layer name
                var layerName = layer.name.replace(/[^a-zA-Z0-9_-]/g, '_');
                // Save to same directory as source file
                var outputPath = directory + baseName + '_' + layerName + '.png';

                // Export as PNG
                sprite.saveAs(outputPath, true);

                // Undo trim to restore original size
                app.command.Undo();

                exportedCount++;
            }

            // Restore original visibility
            for (var i = 0; i < originalVisibility.length; i++) {
                var layerInfo = originalVisibility[i];
                var layer = sprite.layer(layerInfo.index);
                if (layer) {
                    layer.isVisible = layerInfo.visible;
                }
            }

            // Commit final state
            sprite.commit();

            // Show success message
            var msg = 'Successfully exported ' + exportedCount + ' layer(s) to:\n' + directory;
            app.createDialog('Success').addLabel(msg);
        }
    }
}
