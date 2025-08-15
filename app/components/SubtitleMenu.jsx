import React from "react";
import { View } from "react-native";
import { Divider, IconButton, Menu, Text, useTheme } from "react-native-paper";

const SubtitleMenu = ({
  visible,
  onDismiss,
  onShowMenu,
  onSelectLanguage,
  subtitleLanguages,
  hasSubtitleTrack,
}) => {
  const { colors } = useTheme();

  if (subtitleLanguages.length === 0) {
    return null;
  }

  return (
    <View>
      <Menu
        visible={visible}
        onDismiss={onDismiss}
        contentStyle={{
          paddingVertical: 0,
          paddingHorizontal: 0,
          overflow: "hidden",
        }}
        anchorPosition="top"
        anchor={
          <IconButton
            size={24}
            animated
            iconColor={colors.white}
            icon={
              hasSubtitleTrack ? "closed-caption" : "closed-caption-outline"
            }
            onPress={onShowMenu}
          />
        }>
        <Menu.Item
          className="bg-background-1 text-text-1"
          rippleColor={colors.backgroundTertiary}
          onPress={() => onSelectLanguage(null)}
          title={<Text className="text-text-1">None</Text>}
        />
        {subtitleLanguages.map((track, index) => (
          <React.Fragment key={`${track.code}-${index}`}>
            <Divider className="bg-background-3" />
            <Menu.Item
              className="bg-background-1 text-text-1"
              rippleColor={colors.backgroundTertiary}
              onPress={() => onSelectLanguage(track.code)}
              title={<Text className="text-text-1">{track.language}</Text>}
            />
          </React.Fragment>
        ))}
      </Menu>
    </View>
  );
};

export default SubtitleMenu;
