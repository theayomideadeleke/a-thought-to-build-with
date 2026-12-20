import { Column, Text } from '@expo/ui/jetpack-compose';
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
      <Column>
        <Text>Thoughts to Build With</Text>
        <Text>{props.thought}</Text>
      </Column>
    );
  },
  {
    thought: 'A considered thought for your day.',
    publishDate: '',
    thoughtId: '',
  },
);

export default ThoughtWidget;