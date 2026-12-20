import { Text, VStack } from '@expo/ui/swift-ui';
import { containerBackground, font } from '@expo/ui/swift-ui/modifiers';
import { PlatformColor } from 'react-native';
import { createWidget } from 'expo-widgets';

export type ThoughtWidgetProps = {
  thought: string;
  publishDate: string;
  thoughtId: string;
};

const ThoughtWidget = createWidget(
  'ThoughtWidget',
  (props: ThoughtWidgetProps) => {
    'widget';

    return (
      <VStack
        alignment="leading"
        spacing={7}
        modifiers={[containerBackground(PlatformColor('clear'), 'widget')]}
      >
        <Text modifiers={[font({ size: 10, weight: 'medium' })]}>
          Thoughts to Build With
        </Text>
        <Text modifiers={[font({ size: 16, weight: 'medium' })]}>
          {props.thought}
        </Text>
      </VStack>
    );
  },
  {
    thought: 'A considered thought for your day.',
    publishDate: '',
    thoughtId: '',
  },
);

export default ThoughtWidget;